'use client'

import { useEffect, useState } from 'react';
import { getProductsByIds } from '@/actions/products';
import ProductCard from '@/components/ProductCard';
import styles from './RecentlyViewed.module.css';

export default function RecentlyViewed() {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    const fetchRecentlyViewed = async () => {
      try {
        const stored = localStorage.getItem('recentlyViewed');
        if (stored) {
          const ids: string[] = JSON.parse(stored);
          if (ids.length > 0) {
            const fetchedProducts = await getProductsByIds(ids);
            setProducts(fetchedProducts as any[]);
          }
        }
      } catch (e) {
        console.error('Could not fetch recently viewed products', e);
      }
    };

    fetchRecentlyViewed();
  }, []);

  if (products.length === 0) return null;

  return (
    <div className={styles.recentSection}>
      <h2 className={styles.recentTitle}>Recently Viewed</h2>
      <div className={styles.recentGrid}>
        {products.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
