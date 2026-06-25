'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Footer.module.css';
import NewsletterForm from './NewsletterForm';

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <h2 className="brand-font gradient-text">WICKED SMOKES</h2>
          <p className={styles.tagline}>Premium Products • Vapes • Smoke</p>
          <p className={styles.desc}>Elevating your experience with mystical quality.</p>
        </div>
        
        <div className={styles.linksSection}>
          <div className={styles.column}>
            <h3>Shop</h3>
            <Link href="/glass">Water Pipes & Rigs</Link>
            <Link href="/vapes">Vapes & Pens</Link>
            <Link href="/flower">THCA & Prerolls</Link>
            <Link href="/edibles">Gummies</Link>
            <Link href="/accessories">Grinders & Accessories</Link>
            <Link href="/tobacco">Tobacco</Link>
            <Link href="/gift-cards" style={{ color: 'var(--gold-primary)', fontWeight: 'bold' }}>Gift Cards</Link>
          </div>
          
          <div className={styles.column}>
            <h3>Support</h3>
            <Link href="/about">About Us</Link>
            <Link href="/contact">Contact Us</Link>
            <Link href="/shipping">Shipping Policy</Link>
            <Link href="/returns">Returns</Link>
            <Link href="/faq">FAQ</Link>
          </div>

          <div className={styles.column}>
            <h3>Stay Updated</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.9rem' }}>Get exclusive deals & new arrivals straight to your inbox.</p>
            <NewsletterForm />
          </div>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>&copy; {new Date().getFullYear()} Wicked Smokes. All rights reserved.</p>
        <p className={styles.disclaimer}>Must be 21+ to purchase.</p>
      </div>
    </footer>
  );
}
