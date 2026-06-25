"use client";

import { useState, useEffect } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { toggleFavorite, checkFavoriteStatus } from '@/actions/favorites';
import styles from './ProductCard.module.css';
import { useRouter } from 'next/navigation';

export default function FavoriteButton({ productId }: { productId: string }) {
  const [isFavorited, setIsFavorited] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    checkFavoriteStatus(productId).then(status => {
      setIsFavorited(status);
      setIsLoading(false);
    });
  }, [productId]);

  const handleToggle = async (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating to product detail
    if (isLoading) return;

    setIsLoading(true);
    // Optimistic update
    setIsFavorited(!isFavorited);

    const res = await toggleFavorite(productId);
    if (!res.success) {
      if (res.error === 'Must be logged in to favorite items.') {
        router.push('/login');
      }
      // Revert on failure
      setIsFavorited(isFavorited);
    }
    setIsLoading(false);
  };

  if (isLoading && !isFavorited) {
    return <button className={styles.favoriteBtn} disabled><FaRegHeart /></button>;
  }

  return (
    <button 
      className={`${styles.favoriteBtn} ${isFavorited ? styles.favorited : ''}`} 
      onClick={handleToggle}
      aria-label={isFavorited ? "Remove from wishlist" : "Add to wishlist"}
    >
      {isFavorited ? <FaHeart color="var(--gold-primary)" /> : <FaRegHeart />}
    </button>
  );
}
