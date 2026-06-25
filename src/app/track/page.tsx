'use client';

import { useState } from 'react';
import { trackOrder } from '@/actions/orders';
import styles from './page.module.css';

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [orderData, setOrderData] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim() || !email.trim()) return;
    
    setIsLoading(true);
    setError('');
    setOrderData(null);
    
    const result = await trackOrder(orderId.trim(), email.trim());
    
    if (result.success && result.order) {
      setOrderData(result.order);
    } else {
      setError(result.error || 'Failed to find order.');
    }
    
    setIsLoading(false);
  };

  const statuses = ['pending', 'processing', 'shipped', 'delivered'];
  const currentStatusIndex = orderData ? statuses.indexOf(orderData.status) : -1;

  return (
    <main className={styles.container}>
      <h1 className="brand-font" style={{ textAlign: 'center', fontSize: '3rem', color: 'var(--red-light)', textShadow: '0 0 20px rgba(244,67,54,0.4)', marginBottom: '1rem' }}>
        Track Your Order
      </h1>
      <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '3rem' }}>
        Enter your Order ID and Email Address to see real-time updates.
      </p>

      {!orderData ? (
        <form className={`${styles.trackForm} solid-panel`} onSubmit={handleSubmit}>
          {error && <div className={styles.errorAlert}>{error}</div>}
          
          <div className={styles.formGroup}>
            <label>Order ID</label>
            <input 
              type="text" 
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="e.g. clk392..."
              required
              className={styles.input}
            />
          </div>
          
          <div className={styles.formGroup}>
            <label>Email Address</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="The email used at checkout"
              required
              className={styles.input}
            />
          </div>
          
          <button type="submit" className={styles.submitBtn} disabled={isLoading}>
            {isLoading ? 'Searching...' : 'Track Order'}
          </button>
        </form>
      ) : (
        <div className={`${styles.resultCard} solid-panel`}>
          <div className={styles.resultHeader}>
            <div>
              <h2>Order #{orderData.id.slice(0, 8)}</h2>
              <p>Placed on {new Date(orderData.date).toLocaleDateString()}</p>
            </div>
            <button className={styles.newSearchBtn} onClick={() => setOrderData(null)}>Track Another Order</button>
          </div>

          <div className={styles.timeline}>
            {statuses.map((s, idx) => (
              <div key={s} className={`${styles.timelineStep} ${idx <= currentStatusIndex ? styles.active : ''}`}>
                <div className={styles.stepCircle}>
                  {idx <= currentStatusIndex ? '✓' : ''}
                </div>
                <div className={styles.stepLabel}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </div>
                {idx < statuses.length - 1 && <div className={styles.stepLine}></div>}
              </div>
            ))}
          </div>

          <div className={styles.orderDetails}>
            <div className={styles.orderSection}>
              <h3>Shipping Details</h3>
              <p>{orderData.shippingDetails.name}</p>
              <p>{orderData.shippingDetails.address}</p>
              <p>{orderData.shippingDetails.city}, {orderData.shippingDetails.state} {orderData.shippingDetails.zip}</p>
            </div>

            <div className={styles.orderSection}>
              <h3>Items Ordered</h3>
              <div className={styles.itemsList}>
                {orderData.items.map((item: any, idx: number) => (
                  <div key={idx} className={styles.itemRow}>
                    <span>{item.quantity}x {item.product.name}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className={styles.totalRow}>
                <span>Total</span>
                <span>${orderData.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
