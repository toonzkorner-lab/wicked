"use client";

import { useEffect, useState } from 'react';
import { FaCannabis } from 'react-icons/fa';
import styles from './FloatingLeaves.module.css';

export default function FloatingLeaves() {
  const [leaves, setLeaves] = useState<any[]>([]);

  useEffect(() => {
    // Generate random leaves on the client to avoid hydration mismatch
    const generatedLeaves = Array.from({ length: 25 }).map((_, i) => {
      const size = 20 + Math.random() * 40; // 20px to 60px
      const left = Math.random() * 100; // 0 to 100vw
      const duration = 15 + Math.random() * 25; // 15s to 40s float up
      const delay = Math.random() * 20; // 0s to 20s delay
      const rotationDuration = 3 + Math.random() * 7; // Rotation speed
      
      // 50/50 chance of being red or green
      const isRed = Math.random() > 0.5;
      const color = isRed ? 'var(--red-primary)' : 'var(--green-primary)';

      return {
        id: i,
        style: {
          fontSize: `${size}px`,
          left: `${left}vw`,
          color: color,
          animationDuration: `${duration}s`,
          animationDelay: `-${delay}s`,
          '--rot-dur': `${rotationDuration}s`,
          '--rot-dir': Math.random() > 0.5 ? '1' : '-1', // Spin left or right
        } as React.CSSProperties
      };
    });
    
    setLeaves(generatedLeaves);
  }, []);

  if (leaves.length === 0) return null;

  return (
    <div className={styles.leavesContainer}>
      {leaves.map(leaf => (
        <div 
          key={leaf.id} 
          className={styles.leafWrapper} 
          style={leaf.style}
        >
          <FaCannabis 
            className={styles.leafIcon} 
            style={{ 
              animationDuration: `var(--rot-dur)`, 
              animationDirection: leaf.style['--rot-dir'] === '1' ? 'normal' : 'reverse' 
            }} 
          />
        </div>
      ))}
    </div>
  );
}
