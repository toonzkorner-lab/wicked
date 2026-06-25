import Image from 'next/image';
import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>
      <div className={styles.content}>
        <div className={styles.badge}>PREMIUM PRODUCTS • VAPES • SMOKE</div>
        <div className={styles.logoContainer}>
          <img 
            src="/logo1.png" 
            alt="Wicked Smokes Logo" 
            className={styles.heroLogo}
          />
        </div>
        <p className={styles.subtitle}>
          Elevate your experience with our curated selection of premium smoking accessories, vapes, and more.
        </p>
        <div className={styles.actions}>
          <Link href="/products" className={styles.primaryBtn}>
            Shop Now
          </Link>
          <Link href="/about" className={styles.secondaryBtn}>
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}
