"use client";

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getUserOrders } from '@/actions/orders';
import { getUserSubscriptions, cancelSubscription } from '@/actions/subscriptions';
import { redeemPoints } from '@/actions/rewards';
import { getUserGiftCards, claimGiftCard } from '@/actions/giftcards';
import { useToast } from '@/context/ToastContext';
import styles from './page.module.css';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const { showToast } = useToast();
  const [orders, setOrders] = useState<any[]>([]);
  const [subscriptions, setSubscriptions] = useState<any[]>([]);
  const [giftCards, setGiftCards] = useState<any[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  
  const [claimCode, setClaimCode] = useState('');
  const [claiming, setClaiming] = useState(false);

  useEffect(() => {
    if (!user && typeof window !== 'undefined') {
      router.push('/login');
    }
  }, [user, router]);

  const loadData = () => {
    if (user) {
      setLoadingOrders(true);
      Promise.all([
        getUserOrders(user.id),
        getUserSubscriptions(user.id),
        getUserGiftCards(user.id)
      ]).then(([fetchedOrders, fetchedSubscriptions, fetchedGiftCards]) => {
        setOrders(fetchedOrders);
        setSubscriptions(fetchedSubscriptions);
        setGiftCards(fetchedGiftCards);
        setLoadingOrders(false);
      });
    }
  };

  useEffect(() => {
    loadData();
  }, [user]);

  if (!user) {
    return <div className={styles.loading}>Loading Profile...</div>;
  }

  const joinDate = new Date(user.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const toggleOrder = (orderId: string) => {
    setExpandedOrderId(prev => prev === orderId ? null : orderId);
  };

  const statuses = ['pending', 'processing', 'shipped', 'delivered'];

  const handleCopyGiftCard = (code: string) => {
    navigator.clipboard.writeText(code);
    showToast('Gift card code copied!', 'success');
  };

  const handleClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!claimCode.trim()) return;
    
    setClaiming(true);
    try {
      const res = await claimGiftCard(claimCode.trim().toUpperCase(), user.id);
      if (res.success) {
        showToast('Gift card claimed successfully!', 'success');
        setClaimCode('');
        loadData(); // refresh gift cards
      } else {
        alert(res.error || 'Failed to claim gift card');
      }
    } catch (err) {
      console.error(err);
      alert('An error occurred while claiming the gift card');
    } finally {
      setClaiming(false);
    }
  };

  return (
    <main className={styles.container}>
      <h1 className={`${styles.pageTitle} brand-font`}>My Account</h1>
      
      <div className={styles.grid}>
        <div className={styles.sidebar}>
          <div className={`${styles.card} solid-panel`}>
            <div className={styles.avatar}>
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h2 className={styles.userName}>{user.name}</h2>
            <p className={styles.userEmail}>{user.email}</p>
            <p className={styles.joinDate}>Member since {joinDate}</p>
            
            <button onClick={logout} className={styles.logoutBtn}>
              Sign Out
            </button>
          </div>

          <div className={`${styles.card} solid-panel`} style={{ marginTop: '2rem', textAlign: 'center' }}>
            <h3 style={{ color: 'var(--gold-primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '1.5rem' }}>★</span> Wicked Rewards
            </h3>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>
              {(user as any).points || 0}
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Available Points</p>
            <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--panel-border)', color: 'var(--green-primary)', fontWeight: 'bold', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <span>${(((user as any).points || 0) * 0.05).toFixed(2)} Value</span>
              <button 
                onClick={async () => {
                  const points = (user as any).points || 0;
                  if (points <= 0) return alert('Not enough points to redeem.');
                  if (confirm(`Redeem ${points} points for a $${(points * 0.05).toFixed(2)} discount code?`)) {
                    const res = await redeemPoints(user.id, points);
                    if (res.success) {
                      alert(`SUCCESS! Your discount code is:\n\n${res.code}\n\nPlease copy this code now. It can be applied at checkout.`);
                      // Quick hack to force a UI update of the points without full reload
                      if (typeof window !== 'undefined') window.location.reload();
                    } else {
                      alert(res.error || 'Failed to redeem points.');
                    }
                  }
                }}
                disabled={!user || (user as any).points <= 0}
                style={{
                  background: 'var(--gold-primary)',
                  color: 'black',
                  border: 'none',
                  padding: '0.5rem',
                  borderRadius: '4px',
                  fontWeight: 'bold',
                  cursor: (user as any).points > 0 ? 'pointer' : 'not-allowed',
                  opacity: (user as any).points > 0 ? 1 : 0.5
                }}
              >
                Redeem All Points
              </button>
            </div>
            <p style={{ fontSize: '0.8rem', color: '#888', marginTop: '1rem' }}>Earn 1 point for every $1 spent!</p>
          </div>
        </div>

        <div className={styles.mainContent}>
          <div className={`${styles.card} solid-panel`}>
            <h2 className={styles.sectionTitle}>Order History</h2>
            
            {loadingOrders ? (
              <p>Loading orders...</p>
            ) : orders.length > 0 ? (
              <ul className={styles.orderList}>
                {orders.map((order, i) => {
                  const isExpanded = expandedOrderId === order.id;
                  const currentIdx = statuses.indexOf(order.status);
                  const fillPercent = currentIdx >= 0 ? (currentIdx / (statuses.length - 1)) * 100 : 0;

                  return (
                    <li key={i} className={styles.orderItemWrapper}>
                      <div
                        className={styles.orderItemClickable}
                        onClick={() => toggleOrder(order.id)}
                      >
                        <div className={styles.orderItemContent}>
                          <div>
                            <p className={styles.orderId}>
                              Order #{order.id}{' '}
                              <span style={{
                                fontSize: '0.75rem', 
                                marginLeft: '10px',
                                padding: '2px 8px',
                                borderRadius: '12px',
                                fontWeight: 'bold',
                                color: '#fff',
                                backgroundColor: 
                                  order.status === 'delivered' ? 'var(--green-primary)' :
                                  order.status === 'shipped' ? '#ff9800' :
                                  order.status === 'cancelled' ? 'var(--red-primary)' :
                                  '#666'
                              }}>
                                {order.status.toUpperCase()}
                              </span>
                            </p>
                            <p className={styles.orderDate}>{new Date(order.date).toLocaleDateString()}</p>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div className={styles.orderTotal}>
                              ${order.total.toFixed(2)}
                            </div>
                            <span className={`${styles.expandIcon} ${isExpanded ? styles.expanded : ''}`}>
                              ▼
                            </span>
                          </div>
                        </div>
                      </div>

                      {isExpanded && (
                        <div className={styles.orderDetails}>
                          {/* Status Tracker */}
                          <h4 style={{ color: 'var(--text-color)', margin: '0 0 0.5rem 0' }}>Order Status</h4>
                          <div className={styles.statusTracker}>
                            <div className={styles.statusLine}>
                              <div
                                className={styles.statusLineFill}
                                style={{ width: `${fillPercent}%` }}
                              />
                            </div>
                            {statuses.map((status, idx) => (
                              <div key={status} className={styles.statusStep}>
                                <div
                                  className={`${styles.statusDot} ${
                                    idx < currentIdx ? styles.completed : ''
                                  } ${idx === currentIdx ? styles.current : ''}`}
                                />
                                <span className={styles.statusLabel}>{status}</span>
                              </div>
                            ))}
                          </div>

                          <div className={styles.summaryRow} style={{ marginTop: '1rem', fontWeight: 'bold' }}>
                            <span>Total</span>
                            <span>${order.total.toFixed(2)}</span>
                          </div>
                          {order.pointsEarned > 0 && (
                            <div className={styles.summaryRow} style={{ color: 'var(--gold-primary)', fontSize: '0.9rem' }}>
                              <span>Points Earned</span>
                              <span>+{order.pointsEarned}</span>
                            </div>
                          )}
                          {order.pointsUsed > 0 && (
                            <div className={styles.summaryRow} style={{ color: 'var(--red-primary)', fontSize: '0.9rem' }}>
                              <span>Points Used</span>
                              <span>-{order.pointsUsed}</span>
                            </div>
                          )}
                          <div style={{ marginTop: '1.5rem' }}>
                            <h4 style={{ color: 'var(--text-color)', marginBottom: '0.5rem' }}>Items</h4>
                            {order.items.map((item: any, idx: number) => {
                              const product = typeof item.product === 'string' ? JSON.parse(item.product) : item.product;
                              return (
                                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.9rem' }}>
                                  <span style={{ color: 'var(--text-muted)' }}>{product.name} x{item.quantity}</span>
                                  <span style={{ color: 'white' }}>${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                              );
                            })}
                          </div>

                          {/* Shipping Details */}
                          {order.shippingDetails && (
                            <>
                              <h4 style={{ color: 'var(--text-color)', margin: '1rem 0 0.5rem 0' }}>Shipping Details</h4>
                              <div className={styles.shippingInfo}>
                                <p style={{ margin: '0 0 0.25rem 0' }}>{order.shippingDetails.name}</p>
                                <p style={{ margin: '0 0 0.25rem 0' }}>{order.shippingDetails.address}</p>
                                <p style={{ margin: 0 }}>
                                  {order.shippingDetails.city}, {order.shippingDetails.state} {order.shippingDetails.zip}
                                </p>
                              </div>
                            </>
                          )}

                          {/* Coupon Code */}
                          {order.couponCode && (
                            <p style={{ marginTop: '1rem', color: 'var(--gold-primary)', fontSize: '0.9rem' }}>
                              🏷️ Coupon applied: <strong>{order.couponCode}</strong>
                            </p>
                          )}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className={styles.emptyState}>
                <div className={styles.emptyIcon}>📦</div>
                <h3>No orders yet</h3>
                <p>When you make a purchase, your order history will appear here.</p>
                <button onClick={() => router.push('/')} className={styles.shopBtn}>
                  Start Shopping
                </button>
              </div>
            )}
          </div>

          <div className={`${styles.card} solid-panel`} style={{ marginTop: '2rem' }}>
            <h2 className={styles.sectionTitle}>My Gift Cards</h2>
            
            <form onSubmit={handleClaim} style={{ marginBottom: '2rem', display: 'flex', gap: '0.5rem' }}>
              <input 
                type="text" 
                placeholder="Have a code? e.g. GIFT-ABCDE" 
                value={claimCode}
                onChange={(e) => setClaimCode(e.target.value)}
                style={{ flex: 1, padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--panel-border)', background: 'rgba(255,255,255,0.05)', color: 'white' }}
              />
              <button 
                type="submit" 
                disabled={claiming || !claimCode.trim()}
                style={{ padding: '0.75rem 1.5rem', background: 'var(--gold-primary)', color: 'black', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: claiming || !claimCode.trim() ? 'not-allowed' : 'pointer', opacity: claiming || !claimCode.trim() ? 0.6 : 1 }}
              >
                {claiming ? 'Claiming...' : 'Claim Card'}
              </button>
            </form>
            
            {loadingOrders ? (
              <p>Loading gift cards...</p>
            ) : giftCards.length > 0 ? (
              <div style={{ display: 'grid', gap: '1rem' }}>
                {giftCards.map((gc) => (
                  <div key={gc.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.3)', padding: '1rem 1.5rem', borderRadius: '8px', border: '1px solid var(--panel-border)' }}>
                    <div>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.2rem' }}>Code</p>
                      <p style={{ color: 'var(--gold-primary)', fontSize: '1.2rem', fontWeight: 'bold', fontFamily: 'monospace', letterSpacing: '1px' }}>{gc.code}</p>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.3rem' }}>Purchased: {new Date(gc.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ color: gc.isActive && gc.balance > 0 ? 'var(--green-primary)' : 'var(--red-primary)', fontWeight: 'bold', fontSize: '1.2rem' }}>
                        ${gc.balance.toFixed(2)}
                      </p>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>{gc.isActive && gc.balance > 0 ? 'Active' : 'Inactive / Zero Balance'}</p>
                      <button 
                        onClick={() => handleCopyGiftCard(gc.code)}
                        style={{ background: 'transparent', color: 'white', border: '1px solid var(--panel-border)', padding: '0.3rem 0.6rem', borderRadius: '4px', fontSize: '0.8rem', cursor: 'pointer' }}
                      >
                        Copy
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: 'var(--text-muted)' }}>You haven't purchased or claimed any gift cards yet.</p>
            )}
          </div>

          <div className={`${styles.card} solid-panel`} style={{ marginTop: '2rem' }}>
            <h2 className={styles.sectionTitle}>My Subscriptions</h2>
            
            {loadingOrders ? (
              <p>Loading subscriptions...</p>
            ) : subscriptions.length > 0 ? (
              <ul className={styles.orderList}>
                {subscriptions.map((sub, i) => (
                  <li key={i} className={styles.orderItemWrapper}>
                    <div className={styles.orderItemClickable} style={{ cursor: 'default' }}>
                      <div className={styles.orderItemContent}>
                        <div className={styles.orderHeader}>
                          <span className={styles.orderId}>{(sub as any).product?.name}</span>
                          <span className={`${styles.orderStatus} ${sub.status === 'active' ? styles.statusDelivered : styles.statusPending}`}>
                            {sub.status}
                          </span>
                        </div>
                        <div className={styles.orderDetails}>
                          <span>Qty: {sub.quantity}</span>
                          <span>${sub.price.toFixed(2)}/{sub.frequency}</span>
                          {sub.variantName && <span>Variant: {sub.variantName}</span>}
                          <span>Started: {new Date(sub.createdAt).toLocaleDateString()}</span>
                        </div>
                        {sub.status === 'active' && (
                          <div style={{ marginTop: '1rem' }}>
                            <button 
                              className={styles.logoutBtn} 
                              style={{ width: 'auto', padding: '0.4rem 1rem', fontSize: '0.9rem' }}
                              onClick={async () => {
                                if (confirm('Are you sure you want to cancel this subscription?')) {
                                  const res = await cancelSubscription(sub.id);
                                  if (res.success) {
                                    setSubscriptions(prev => prev.map(s => s.id === sub.id ? { ...s, status: 'cancelled' } : s));
                                  } else {
                                    alert(res.error || 'Failed to cancel');
                                  }
                                }
                              }}
                            >
                              Cancel Subscription
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={styles.emptyState}>You don't have any active subscriptions yet.</p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

