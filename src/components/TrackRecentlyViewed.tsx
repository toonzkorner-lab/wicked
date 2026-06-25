'use client'

import { useEffect } from 'react';

export default function TrackRecentlyViewed({ productId }: { productId: string }) {
  useEffect(() => {
    try {
      const stored = localStorage.getItem('recentlyViewed');
      let viewed: string[] = stored ? JSON.parse(stored) : [];
      
      // Remove if already exists
      viewed = viewed.filter(id => id !== productId);
      
      // Add to front
      viewed.unshift(productId);
      
      // Keep only max 5
      if (viewed.length > 5) {
        viewed = viewed.slice(0, 5);
      }
      
      localStorage.setItem('recentlyViewed', JSON.stringify(viewed));
    } catch (e) {
      console.error('Could not save recently viewed products', e);
    }
  }, [productId]);

  return null;
}
