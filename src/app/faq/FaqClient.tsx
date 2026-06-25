'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './faq.module.css';

interface FAQ {
  id: string;
  category: 'general' | 'shipping' | 'products' | 'returns' | 'payments';
  question: string;
  answer: React.ReactNode;
}

const FAQ_ITEMS: FAQ[] = [
  {
    id: 'age-req',
    category: 'general',
    question: 'How old do I need to be to buy from Wicked Smokes?',
    answer: 'You must be at least 21 years of age to purchase any products from our store, in compliance with federal and state regulations. We require age verification during checkout and an adult signature upon delivery.'
  },
  {
    id: 'shipping-nationwide',
    category: 'shipping',
    question: 'Do you ship your products nationwide?',
    answer: 'Yes, we ship to most locations across the United States. However, certain local and state restrictions apply to specific products, such as THCA flower or flavored vapes. We comply with all local laws and will notify you if a product cannot be shipped to your location.'
  },
  {
    id: 'thca-legal',
    category: 'products',
    question: 'What is THCA flower, and is it legal?',
    answer: 'THCA (Tetrahydrocannabinolic Acid) is a natural cannabinoid found in hemp. Under the 2018 Farm Bill, hemp-derived products containing less than 0.3% Delta-9 THC by dry weight are federally legal. THCA converts to Delta-9 THC when heated (decarboxylated). We only ship to states where hemp-derived cannabinoids are legal.'
  },
  {
    id: 'discreet-packaging',
    category: 'shipping',
    question: 'Is your shipping packaging discreet?',
    answer: 'Absolutely. We value your privacy. All orders are shipped in plain, unmarked boxes or mailers with a generic return address. There is no mention of "Wicked Smokes" or smoking products on the outside of the packaging.'
  },
  {
    id: 'track-order',
    category: 'shipping',
    question: 'How can I track my order?',
    answer: (
      <span>
        Once your order ships, you will receive a confirmation email containing a tracking number. You can also view your order status and tracking details directly in your account profile under the{' '}
        <Link href="/profile">Orders</Link> section.
      </span>
    )
  },
  {
    id: 'return-policy',
    category: 'returns',
    question: 'What is your return policy?',
    answer: (
      <span>
        We accept returns on unused, unopened items in their original packaging within 14 days of delivery. Due to hygiene and safety standards, used items, opened consumables (like e-liquids and edibles), and sale items cannot be returned. Please visit our{' '}
        <Link href="/returns">Returns</Link> page for more information.
      </span>
    )
  },
  {
    id: 'broken-glass',
    category: 'returns',
    question: 'What should I do if my glass item arrives broken?',
    answer: 'Although we pack our glass items with extreme care, accidents can happen during transit. If your item arrives damaged, please take clear photos of the broken item and packaging and contact us at support@wickedsmokes.com within 48 hours of delivery. We will issue a replacement or refund immediately.'
  },
  {
    id: 'vape-auth',
    category: 'products',
    question: 'Are the vape brands you sell authentic?',
    answer: 'Yes, authenticity is guaranteed. We source all vaporizers, devices, and e-liquids directly from the manufacturers or their authorized distributors. Most vape products feature a scratch-off QR code on the box that you can scan to verify authenticity on the manufacturer\'s website.'
  },
  {
    id: 'glass-source',
    category: 'products',
    question: 'Where is your glassware sourced?',
    answer: 'We stock a curated selection of both premium imported glassware and high-end, American-made artisan glass. We work closely with local glassblowers to offer unique, hand-blown functional art.'
  },
  {
    id: 'gift-cards',
    category: 'general',
    question: 'Do you offer digital or physical gift cards?',
    answer: (
      <span>
        Yes! We offer digital Gift Cards that are sent directly to your email (or your recipient\'s email) immediately after purchase. They can be redeemed online at checkout. Please check our{' '}
        <Link href="/gift-cards" style={{ fontWeight: 'bold' }}>Gift Cards</Link> page to purchase.
      </span>
    )
  },
  {
    id: 'modify-order',
    category: 'returns',
    question: 'Can I modify or cancel my order after placing it?',
    answer: 'Because we process and ship orders as quickly as possible, we can only accommodate modifications or cancellations within 30 minutes of order placement. Please contact our support team immediately if you need to change or cancel your order.'
  },
  {
    id: 'payment-options',
    category: 'payments',
    question: 'What payment options do you accept?',
    answer: 'We accept all major credit cards (Visa, Mastercard, American Express, Discover) and select secure mobile payment options. All transactions are encrypted and processed securely.'
  },
  {
    id: 'store-location',
    category: 'general',
    question: 'Do you have a physical retail location I can visit?',
    answer: 'Yes! We have our flagship retail store located in Arlington, Texas. You can stop by to browse our full selection, consult with our expert staff, and check out exclusive store-only products.'
  },
  {
    id: 'glass-clean',
    category: 'products',
    question: 'How should I clean and maintain my glassware?',
    answer: 'To keep your glass pieces performing and looking their best, we recommend cleaning them regularly using isopropyl alcohol (90% or higher) and coarse salt, or a specialized glass cleaner. Rinse thoroughly with warm water and let dry completely before use.'
  },
  {
    id: 'support-contact',
    category: 'general',
    question: 'How do I contact customer support?',
    answer: (
      <span>
        Our support team is here to help! You can reach us via our{' '}
        <Link href="/contact">Contact Us</Link> page, send an email to support@wickedsmokes.com, or use the interactive Chat Assistant located at the bottom-right corner of our website.
      </span>
    )
  }
];

const CATEGORIES = [
  { id: 'all', label: 'All FAQs' },
  { id: 'general', label: 'General' },
  { id: 'shipping', label: 'Shipping' },
  { id: 'products', label: 'Products' },
  { id: 'returns', label: 'Returns & Orders' },
  { id: 'payments', label: 'Payments' }
];

export default function FaqClient() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedIds(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const filteredFaqs = FAQ_ITEMS.filter(faq => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (typeof faq.answer === 'string' && faq.answer.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <main className={styles.container}>
      <div className={styles.header}>
        <h1 className={`${styles.title} brand-font`}>Frequently Asked Questions</h1>
        <p className={styles.subtitle}>
          Got questions? We have answers. Find everything you need to know about our products, shipping, and services.
        </p>
      </div>

      <div className={styles.searchWrapper}>
        <span className={styles.searchIcon}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </span>
        <input
          type="text"
          placeholder="Search FAQs..."
          className={styles.searchInput}
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
        />
      </div>

      <div className={styles.categories}>
        {CATEGORIES.map(category => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`${styles.categoryBtn} ${activeCategory === category.id ? styles.activeCategory : ''}`}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className={styles.faqList}>
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map(faq => {
            const isExpanded = !!expandedIds[faq.id];
            return (
              <div key={faq.id} className={styles.faqItem}>
                <div
                  className={styles.faqQuestionWrapper}
                  onClick={() => toggleExpand(faq.id)}
                >
                  <h3 className={styles.faqQuestion}>{faq.question}</h3>
                  <span className={`${styles.faqIcon} ${isExpanded ? styles.faqIconExpanded : ''}`}>+</span>
                </div>
                <div className={`${styles.faqAnswerWrapper} ${isExpanded ? styles.faqAnswerWrapperExpanded : ''}`}>
                  <div className={styles.faqAnswer}>
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className={styles.noResults}>
            No FAQs found matching &quot;{searchQuery}&quot;. Please try a different search or contact us!
          </div>
        )}
      </div>

      <div className={styles.contactBox}>
        <h2 className={`${styles.contactTitle} brand-font`}>Still have questions?</h2>
        <p className={styles.contactText}>Our friendly team is always here to help you clear the air.</p>
        <Link href="/contact" className={styles.contactBtn}>
          Get in Touch
        </Link>
      </div>
    </main>
  );
}
