"use client";

import { useState, useRef, useEffect } from "react";
import { getRecommendations } from "@/actions/chat";
import Image from "next/image";
import Link from "next/link";

type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
};

type Message = {
  id: string;
  role: "user" | "bot";
  text: string;
  products?: Product[];
};

import styles from './ChatAssistant.module.css';

export default function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "bot",
      text: "High there! How can I help you find the perfect product today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      text: input.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const recommendedProducts = await getRecommendations(userMessage.text);
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "bot",
        text: recommendedProducts.length > 0 
          ? "Here are some recommendations:" 
          : "I couldn't find any specific recommendations, but check out our catalog!",
        products: recommendedProducts,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Error getting recommendations:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "bot",
          text: "Sorry, I'm having a little trouble right now. Please try again later.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={styles.chatButton}
        aria-label="Toggle chat assistant"
      >
        {isOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className={styles.chatWindow}>
          <div className={styles.chatHeader}>
            <div className={styles.headerInfo}>
              <div className={styles.botAvatar}>
                🌿
              </div>
              <div>
                <h3 className={styles.headerTitle}>Wicked Budtender</h3>
                <p className={styles.statusText}>Online</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className={styles.closeBtn}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          <div className={styles.messagesContainer}>
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`${styles.messageRow} ${
                  msg.role === "user" ? styles.messageUser : styles.messageBot
                }`}
              >
                <div
                  className={`${styles.messageBubble} ${
                    msg.role === "user" ? styles.bubbleUser : styles.bubbleBot
                  }`}
                >
                  {msg.text}
                </div>
                
                {msg.products && msg.products.length > 0 && (
                  <div className={styles.productsList}>
                    {msg.products.map((p) => (
                      <Link 
                        key={p.id} 
                        href={`/product/${p.id}`}
                        className={styles.productCard}
                      >
                        <div className={styles.productImageWrapper}>
                          <Image
                            src={p.image}
                            alt={p.name}
                            fill
                            className={styles.productImage}
                          />
                        </div>
                        <div className={styles.productInfo}>
                          <span className={styles.productName}>{p.name}</span>
                          <span className={styles.productPrice}>${p.price.toFixed(2)}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className={styles.loadingWrapper}>
                <div className={styles.loadingBubble}>
                  <span className={styles.dot}>.</span>
                  <span className={styles.dot} style={{ animationDelay: "0.2s" }}>.</span>
                  <span className={styles.dot} style={{ animationDelay: "0.4s" }}>.</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSubmit} className={styles.chatForm}>
            <div className={styles.inputWrapper}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about sleep, energy, etc..."
                className={styles.chatInput}
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className={styles.sendBtn}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
