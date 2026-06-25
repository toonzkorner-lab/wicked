"use client";

import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import Image from 'next/image';
import styles from './page.module.css';

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <main className={styles.container}>
        <div className={`${styles.emptyState} solid-panel`}>
          <h1>Your Cart is Empty</h1>
          <p>Looks like you haven't added anything to your cart yet.</p>
          <Link href="/" className={styles.continueBtn}>
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.container}>
      <h1 className="brand-font" style={{ marginBottom: '2rem' }}>Your Cart</h1>
      
      <div className={styles.grid}>
        <div className={styles.cartItems}>
          {cart.map((item) => (
            <div key={`${item.product.id}-${item.isSubscription}`} className={`${styles.itemCard} solid-panel`}>
              <div className={styles.itemImage}>
                <img src={item.product.image} alt={item.product.name} />
              </div>
              <div className={styles.itemDetails}>
                <h3>
                  {item.product.name}
                  {item.selectedVariant && (
                    <span style={{ fontSize: '0.85rem', color: '#aaa', marginLeft: '0.5rem' }}>- {item.selectedVariant.name}</span>
                  )}
                  {item.isSubscription && (
                    <span style={{ color: 'var(--gold-primary)', fontSize: '0.8rem', marginLeft: '0.5rem', border: '1px solid', padding: '0.1rem 0.3rem', borderRadius: '4px' }}>Subscription (-10%)</span>
                  )}
                </h3>
                <p className={styles.price}>${((item.selectedVariant ? item.selectedVariant.price : item.product.price) * (item.isSubscription ? 0.9 : 1)).toFixed(2)}</p>
                <div className={styles.quantityControls}>
                  <button onClick={() => updateQuantity(item.product.id, item.quantity - 1, !!item.isSubscription, item.selectedVariant?.id || '')}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.product.id, item.quantity + 1, !!item.isSubscription, item.selectedVariant?.id || '')}>+</button>
                </div>
              </div>
              <div className={styles.itemTotal}>
                <p>${((item.selectedVariant ? item.selectedVariant.price : item.product.price) * (item.isSubscription ? 0.9 : 1) * item.quantity).toFixed(2)}</p>
                <button onClick={() => removeFromCart(item.product.id, !!item.isSubscription, item.selectedVariant?.id || '')} className={styles.removeBtn}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.orderSummary}>
          <div className={`${styles.summaryCard} solid-panel`}>
            <h2>Order Summary</h2>
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
            <div className={`${styles.summaryRow} ${styles.total}`}>
              <span>Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <Link href="/checkout" className={styles.checkoutBtn}>
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
