"use client";

import { useState } from "react";
import { subscribeNewsletter } from "@/actions/newsletter";
import { useToast } from "@/context/ToastContext";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    const res = await subscribeNewsletter(email);
    setLoading(false);

    if (res.success) {
      showToast("Subscribed successfully!", "success");
      setEmail("");
    } else {
      showToast(res.error || "Failed to subscribe", "error");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: "0.5rem" }}>
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        style={{
          flex: 1,
          padding: "0.8rem",
          borderRadius: "4px",
          border: "1px solid var(--panel-border)",
          background: "var(--bg-color-dark)",
          color: "white",
        }}
      />
      <button
        type="submit"
        disabled={loading}
        style={{
          padding: "0.8rem 1.2rem",
          background: "var(--gold-primary)",
          color: "black",
          border: "none",
          borderRadius: "4px",
          fontWeight: "bold",
          cursor: loading ? "not-allowed" : "pointer",
        }}
      >
        {loading ? "..." : "Subscribe"}
      </button>
    </form>
  );
}
