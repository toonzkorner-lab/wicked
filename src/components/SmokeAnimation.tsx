"use client";

import { useEffect, useState } from 'react';
import styles from './SmokeAnimation.module.css';

export default function SmokeAnimation() {
  const [puffs, setPuffs] = useState<any[]>([]);

  useEffect(() => {
    // Generate random values for the smoke puffs only on the client
    const generatedPuffs = Array.from({ length: 35 }).map((_, i) => {
      const size = 300 + Math.random() * 500;
      const left = Math.random() * 100; // 0 to 100vw
      const duration = 12 + Math.random() * 20; // 12s to 32s
      const delay = Math.random() * 20; // 0s to 20s
      const direction = Math.random() > 0.5 ? 1 : -1;
      const translateX = direction * (50 + Math.random() * 150);

      return {
        id: i,
        style: {
          width: `${size}px`,
          height: `${size}px`,
          left: `${left}vw`,
          animationDuration: `${duration}s`,
          animationDelay: `-${delay}s`,
          '--translate-x': `${translateX}px`,
        } as React.CSSProperties
      };
    });
    
    setPuffs(generatedPuffs);
  }, []);

  // Return empty container during SSR to prevent hydration mismatch
  if (puffs.length === 0) {
    return <div className={styles.smokeContainer}></div>;
  }

  return (
    <div className={styles.smokeContainer}>
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <filter id="smoke-filter">
          <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="60" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      {puffs.map(puff => (
        <div 
          key={puff.id} 
          className={styles.smokePuff} 
          style={puff.style}
        />
      ))}
    </div>
  );
}
