"use client";

import { useCart } from '@/context/CartContext';
import { Product } from '@/lib/data';
import { useToast } from '@/context/ToastContext';
import styles from '@/app/product/[id]/page.module.css';
import { useState, useMemo } from 'react';

interface Variant {
  id: string;
  name: string;
  price: number;
}

export default function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [isSubscription, setIsSubscription] = useState(false);
  
  const variants: Variant[] = useMemo(() => {
    if (!(product as any).variants) return [];
    try {
      return JSON.parse((product as any).variants);
    } catch (e) {
      return [];
    }
  }, [product]);

  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(variants.length > 0 ? variants[0] : null);

  const displayPrice = selectedVariant ? selectedVariant.price : product.price;

  const handleAdd = () => {
    addToCart(product, 1, isSubscription, selectedVariant);
    showToast(isSubscription ? 'Added subscription to cart!' : 'Added to cart!');
  };

  if (product.inventory !== undefined && product.inventory <= 0) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div className={styles.price}>${displayPrice.toFixed(2)}</div>
        <button className={styles.outOfStockBtn} disabled>
          Out of Stock
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {variants.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <span style={{ fontWeight: 'bold', color: '#ccc' }}>Select Option:</span>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {variants.map(v => (
              <button
                key={v.id}
                onClick={() => setSelectedVariant(v)}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '4px',
                  border: selectedVariant?.id === v.id ? '2px solid var(--red-primary)' : '1px solid #333',
                  background: selectedVariant?.id === v.id ? 'rgba(244, 67, 54, 0.1)' : '#1a1a1a',
                  color: selectedVariant?.id === v.id ? '#fff' : '#aaa',
                  cursor: 'pointer',
                  fontWeight: selectedVariant?.id === v.id ? 'bold' : 'normal',
                  transition: 'all 0.2s ease'
                }}
              >
                {v.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className={styles.price}>
        ${displayPrice.toFixed(2)}
        {isSubscription && <span style={{ fontSize: '1rem', color: 'var(--gold-primary)', marginLeft: '0.5rem' }}>(-10% Subscribe)</span>}
      </div>

      {(product as any).isSubscriptionEligible && (
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', color: 'var(--gold-primary)', fontWeight: 'bold' }}>
          <input 
            type="checkbox" 
            checked={isSubscription} 
            onChange={(e) => setIsSubscription(e.target.checked)}
            style={{ width: '18px', height: '18px', accentColor: 'var(--gold-primary)' }}
          />
          Subscribe & Save 10%
        </label>
      )}

      <button 
        className={styles.primaryBtn}
        onClick={handleAdd}
      >
        ADD TO CART
      </button>
    </div>
  );
}
