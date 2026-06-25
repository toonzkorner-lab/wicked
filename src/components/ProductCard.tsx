"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/data';
import { useCart } from '@/context/CartContext';
import { useState } from 'react';
import styles from './ProductCard.module.css';
import FavoriteButton from './FavoriteButton';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const isOutOfStock = product.inventory !== undefined && product.inventory <= 0;

  // Determine badge color based on text
  let badgeClass = styles.badge;
  if (product.badge === 'Best Seller') badgeClass += ` ${styles.badgeGold}`;
  else if (product.badge === 'New') badgeClass += ` ${styles.badgeGreen}`;
  else if (product.badge === 'Premium') badgeClass += ` ${styles.badgePurple}`;

  return (
    <Link href={`/product/${product.id}`} className={`${styles.card} solid-panel`}>
      <div className={styles.imageContainer}>
        {product.video ? (
          <div className={styles.videoIndicator}>
            <video src={product.video} muted loop autoPlay playsInline className={styles.videoPreview} />
            <span className={styles.playIcon}>▶</span>
          </div>
        ) : (
          <Image 
            src={product.image} 
            alt={product.name} 
            className={styles.image}
            width={400}
            height={400}
          />
        )}
        <div className={styles.categoryBadge}>{product.category}</div>
        {product.badge && <div className={badgeClass}>{product.badge}</div>}
        <div className={styles.favoriteWrapper} onClick={e => e.preventDefault()}>
          <FavoriteButton productId={product.id} />
        </div>
        {isOutOfStock && (
          <div className={styles.outOfStockBadge}>Out of Stock</div>
        )}
      </div>
      <div className={styles.info}>
        <h3 className={styles.name}>{product.name}</h3>
        <div className={styles.rating}>
          <span className="text-red">★</span> {product.rating}
        </div>
        <p className={styles.price}>${product.price.toFixed(2)}</p>
        {isOutOfStock ? (
          <button className={styles.outOfStockBtn} disabled>Out of Stock</button>
        ) : (
          <button 
            className={`${styles.addBtn} ${added ? styles.added : ''}`} 
            onClick={handleAddToCart}
          >
            {added ? '✓ Added to Cart' : 'Add to Cart'}
          </button>
        )}
      </div>
    </Link>
  );
}
