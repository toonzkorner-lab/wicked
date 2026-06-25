'use client';

import { useState, useEffect } from 'react';
import styles from './FomoPopup.module.css';

const MOCK_DATA = [
  { location: 'Austin, TX', item: 'Premium Glass Rig', time: '12 mins ago' },
  { location: 'Los Angeles, CA', item: 'Delta-8 Disposable Vape', time: '4 mins ago' },
  { location: 'Denver, CO', item: 'THCA Premium Flower', time: '1 hour ago' },
  { location: 'Miami, FL', item: 'Silicone Bong', time: '20 mins ago' },
  { location: 'New York, NY', item: 'Grape Gummies', time: 'Just now' },
  { location: 'Chicago, IL', item: '1000mg Tincture', time: '2 hours ago' },
  { location: 'Seattle, WA', item: 'Glass Hand Pipe', time: '35 mins ago' },
];

export default function FomoPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentNotification, setCurrentNotification] = useState(MOCK_DATA[0]);

  useEffect(() => {
    const initialTimer = setTimeout(() => {
      showRandomPopup();
    }, 10000);

    return () => clearTimeout(initialTimer);
  }, []);

  const showRandomPopup = () => {
    const randomItem = MOCK_DATA[Math.floor(Math.random() * MOCK_DATA.length)];
    setCurrentNotification(randomItem);
    setIsVisible(true);

    setTimeout(() => {
      setIsVisible(false);
      const nextDelay = Math.floor(Math.random() * 30000) + 30000;
      setTimeout(showRandomPopup, nextDelay);
    }, 5000);
  };

  return (
    <div className={`${styles.fomoPopup} ${isVisible ? styles.visible : ''}`}>
      <div className={styles.iconWrapper}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="21" r="1"></circle>
          <circle cx="20" cy="21" r="1"></circle>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
        </svg>
      </div>
      <div className={styles.content}>
        <p className={styles.text}>
          Someone in <strong>{currentNotification.location}</strong> just purchased a <br />
          <span className={styles.item}>{currentNotification.item}</span>
        </p>
        <p className={styles.time}>{currentNotification.time}</p>
      </div>
      <button className={styles.closeBtn} onClick={() => setIsVisible(false)}>
        ✕
      </button>
    </div>
  );
}
