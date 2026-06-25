"use client";

import { useState } from 'react';
import { Product } from '@/lib/data';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import Link from 'next/link';
import styles from './FrequentlyBoughtTogether.module.css';

interface FBTProps {
  mainProduct: Product;
  relatedProducts: Product[];
}

export default function FrequentlyBoughtTogether({ mainProduct, relatedProducts }: FBTProps) {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const allProducts = [mainProduct, ...relatedProducts];
  const [selectedIds, setSelectedIds] = useState<Set<string>>(
    new Set(allProducts.map(p => p.id))
  );

  const toggleSelection = (id: string) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleAddSelected = () => {
    if (selectedIds.size === 0) return;
    
    let addedCount = 0;
    allProducts.forEach(p => {
      if (selectedIds.has(p.id)) {
        addToCart(p, 1);
        addedCount++;
      }
    });
    
    showToast(`Added ${addedCount} item(s) to cart!`, 'success');
  };

  const selectedProducts = allProducts.filter(p => selectedIds.has(p.id));
  const totalPrice = selectedProducts.reduce((sum, p) => sum + p.price, 0);

  if (relatedProducts.length === 0) return null;

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Frequently Bought Together</h2>
      
      <div className={styles.productsRow}>
        {allProducts.map((product, index) => (
          <div key={product.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div className={styles.productCard}>
              <Link href={`/product/${product.id}`} className={styles.imageWrapper}>
                <img src={product.image} alt={product.name} className={styles.image} />
              </Link>
              <label className={styles.checkboxLabel}>
                <input 
                  type="checkbox" 
                  checked={selectedIds.has(product.id)}
                  onChange={() => toggleSelection(product.id)}
                />
                <span className={styles.productName} title={product.name}>{product.name}</span>
              </label>
              <span className={styles.productPrice}>${product.price.toFixed(2)}</span>
            </div>
            {index < allProducts.length - 1 && (
              <span className={styles.plusSign}>+</span>
            )}
          </div>
        ))}
      </div>

      <div className={styles.summary}>
        <div className={styles.totalPrice}>
          Total price: <span>${totalPrice.toFixed(2)}</span>
        </div>
        <button 
          className={styles.addBtn} 
          onClick={handleAddSelected}
          disabled={selectedIds.size === 0}
          style={{ opacity: selectedIds.size === 0 ? 0.5 : 1 }}
        >
          Add selected to cart
        </button>
      </div>
    </div>
  );
}
