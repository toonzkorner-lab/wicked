"use client";

import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { createOrder } from '@/actions/orders';
import Link from 'next/link';
import styles from './page.module.css';

import { validateCoupon } from '@/actions/coupons';
import { validateGiftCard } from '@/actions/giftcards';

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();
  const { user, refreshUser } = useAuth();
  const router = useRouter();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  
  const [promoCode, setPromoCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{code: string, type: string, value: number} | null>(null);
  const [promoError, setPromoError] = useState('');
  const [isApplyingPromo, setIsApplyingPromo] = useState(false);

  const [giftCardCodeInput, setGiftCardCodeInput] = useState('');
  const [appliedGiftCard, setAppliedGiftCard] = useState<{code: string, balance: number} | null>(null);
  const [giftCardError, setGiftCardError] = useState('');
  const [isApplyingGiftCard, setIsApplyingGiftCard] = useState(false);

  const [pointsToRedeem, setPointsToRedeem] = useState<number>(0);
  const maxPointsAvailable = user?.points || 0;
  // 100 points = $5. So 1 point = $0.05
  const pointsDiscountValue = pointsToRedeem * 0.05;

  const baseTotal = appliedCoupon 
    ? (appliedCoupon.type === 'percentage' 
        ? cartTotal * (1 - appliedCoupon.value / 100) 
        : Math.max(0, cartTotal - appliedCoupon.value))
    : cartTotal;

  const finalTotalAfterPoints = Math.max(0, baseTotal - pointsDiscountValue);

  const giftCardAmountToUse = appliedGiftCard 
    ? Math.min(appliedGiftCard.balance, finalTotalAfterPoints) 
    : 0;

  const finalTotal = Number(Math.max(0, finalTotalAfterPoints - giftCardAmountToUse).toFixed(2));

  const hasSubscription = cart.some(item => item.isSubscription);

  if (cart.length === 0) {
    return (
      <main className={styles.container}>
        <div className="solid-panel" style={{ padding: '2rem', textAlign: 'center' }}>
          <h2>Your cart is empty</h2>
          <Link href="/" className={styles.backLink}>Go Back to Shop</Link>
        </div>
      </main>
    );
  }

  if (hasSubscription && !user) {
    return (
      <main className={styles.container}>
        <div className="solid-panel" style={{ padding: '2rem', textAlign: 'center' }}>
          <h2>Account Required</h2>
          <p>You have subscription items in your cart. Please log in or create an account to proceed with checkout.</p>
          <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
            <Link href="/login?redirect=/checkout" className={styles.backLink} style={{ margin: 0, padding: '0.8rem 2rem' }}>Sign In</Link>
            <Link href="/register?redirect=/checkout" className={styles.backLink} style={{ margin: 0, padding: '0.8rem 2rem', background: 'var(--green-primary)', color: 'black', border: 'none' }}>Register</Link>
          </div>
        </div>
      </main>
    );
  }

  const handleApplyPromo = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!promoCode.trim()) return;
    
    setIsApplyingPromo(true);
    setPromoError('');
    
    const result = await validateCoupon(promoCode, cartTotal, user?.email, user?.id);
    if (result.success && result.coupon) {
      setAppliedCoupon({
        code: result.coupon.code,
        type: result.coupon.discountType,
        value: result.coupon.discountValue
      });
    } else {
      setPromoError(result.error || 'Invalid code');
      setAppliedCoupon(null);
    }
    setIsApplyingPromo(false);
  };

  const handleApplyGiftCard = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!giftCardCodeInput.trim()) return;
    setIsApplyingGiftCard(true);
    setGiftCardError('');

    const result = await validateGiftCard(giftCardCodeInput);
    if (result.giftCard) {
      setAppliedGiftCard({
        code: result.giftCard.code,
        balance: result.giftCard.balance
      });
    } else {
      setGiftCardError(result.error || 'Invalid gift card');
      setAppliedGiftCard(null);
    }
    setIsApplyingGiftCard(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    const formData = new FormData(e.target as HTMLFormElement);
    const shippingDetails = {
      name: formData.get('name') as string,
      address: formData.get('address') as string,
      city: formData.get('city') as string,
      state: formData.get('state') as string,
      zip: formData.get('zip') as string,
    };

    const checkoutCart = cart.map(item => {
      const productObj = typeof item.product === 'string' ? JSON.parse(item.product as string) : item.product;
      return {
        ...item,
        price: (item.selectedVariant ? item.selectedVariant.price : productObj.price) * (item.isSubscription ? 0.9 : 1),
        product: {
          ...productObj, 
          isSubscription: item.isSubscription,
          selectedVariant: item.selectedVariant
        }
      };
    });

    const result = await createOrder(
      checkoutCart as any, 
      finalTotal, 
      shippingDetails, 
      user?.id, 
      appliedCoupon?.code, 
      pointsToRedeem,
      appliedGiftCard?.code,
      giftCardAmountToUse
    );

    if (result.success) {
      clearCart();
      if (user) {
        refreshUser();
      }
      router.push(`/checkout/success?orderId=${result.orderId}`);
    } else {
      setError(result.error || 'Checkout failed.');
      setIsSubmitting(false);
    }
  };

  return (
    <main className={styles.container}>
      <h1 className="brand-font">Secure Checkout</h1>
      
      <div className={styles.grid}>
        <form className={styles.checkoutForm} onSubmit={handleSubmit}>
          
          {error && <div className={styles.errorAlert}>{error}</div>}

          {!user && !hasSubscription && (
            <div className="solid-panel" style={{ padding: '1.5rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: '4px solid var(--green-primary)' }}>
              <div>
                <h3 style={{ margin: 0, color: 'var(--green-primary)' }}>Save your order history!</h3>
                <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Sign in or create an account to track your purchases.</p>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <Link href="/login" className={styles.backLink} style={{ margin: 0, padding: '0.5rem 1rem' }}>Sign In</Link>
                <Link href="/register" className={styles.backLink} style={{ margin: 0, padding: '0.5rem 1rem', background: 'var(--green-primary)', color: 'black', border: 'none' }}>Register</Link>
              </div>
            </div>
          )}

          <div className="solid-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
            <h2>Shipping Address</h2>
            <div className={styles.formGroup}>
              <label>Full Name</label>
              <input type="text" name="name" required defaultValue={user?.name || ''} className={styles.input} />
            </div>
            <div className={styles.formGroup}>
              <label>Street Address</label>
              <input type="text" name="address" required className={styles.input} />
            </div>
            <div className={styles.row}>
              <div className={styles.formGroup} style={{ flex: 2 }}>
                <label>City</label>
                <input type="text" name="city" required className={styles.input} />
              </div>
              <div className={styles.formGroup} style={{ flex: 1 }}>
                <label>State</label>
                <input type="text" name="state" required className={styles.input} />
              </div>
              <div className={styles.formGroup} style={{ flex: 1 }}>
                <label>ZIP Code</label>
                <input type="text" name="zip" required className={styles.input} />
              </div>
            </div>
          </div>

          {finalTotal > 0 && (
            <div className="solid-panel" style={{ padding: '2rem' }}>
              <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Payment Details
                <span style={{ fontSize: '0.8rem', backgroundColor: 'var(--green-primary)', color: 'black', padding: '0.2rem 0.5rem', borderRadius: '4px', fontWeight: 'bold' }}>TEST MODE</span>
              </h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                Secured by Stripe. Enter any dummy card number.
              </p>
              
              <div className={styles.stripeElement}>
                <div className={styles.formGroup} style={{ marginBottom: 0 }}>
                  <input type="text" name="cardNumber" required placeholder="Card number" className={styles.stripeInput} />
                </div>
                <div style={{ display: 'flex', borderTop: '1px solid var(--panel-border)' }}>
                  <div className={styles.formGroup} style={{ flex: 1, marginBottom: 0, borderRight: '1px solid var(--panel-border)' }}>
                    <input type="text" name="expiry" required placeholder="MM / YY" className={styles.stripeInput} style={{ borderRadius: 0 }} />
                  </div>
                  <div className={styles.formGroup} style={{ flex: 1, marginBottom: 0 }}>
                    <input type="text" name="cvc" required placeholder="CVC" className={styles.stripeInput} style={{ borderRadius: 0 }} />
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="solid-panel" style={{ padding: '1.5rem', marginBottom: '2rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <input type="checkbox" id="age_verify" name="age_verify" required style={{ width: '20px', height: '20px', cursor: 'pointer' }} />
            <label htmlFor="age_verify" style={{ cursor: 'pointer', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              I verify that I am 21 years of age or older, and I agree to the Terms of Service.
            </label>
          </div>

          <button type="submit" className={styles.payBtn} disabled={isSubmitting}>
            {isSubmitting ? 'Processing...' : `Pay $${finalTotal.toFixed(2)}`}
          </button>
        </form>

        <div className={styles.orderSummary}>
          <div className="solid-panel" style={{ padding: '2rem', position: 'sticky', top: '100px' }}>
            <h2>In Your Cart</h2>
            <div className={styles.miniCart}>
              {cart.map((item, idx) => (
                <div key={idx} className={styles.miniItem}>
                  <span>
                    {item.quantity}x {item.product.name}
                    {item.selectedVariant && (
                      <span style={{ fontSize: '0.85rem', color: '#aaa', marginLeft: '0.5rem' }}>- {item.selectedVariant.name}</span>
                    )}
                    {item.isSubscription && (
                      <span style={{ color: 'var(--gold-primary)', fontSize: '0.7rem', marginLeft: '0.5rem', border: '1px solid', padding: '0.1rem 0.2rem', borderRadius: '4px' }}>
                        Subscription (-10%)
                      </span>
                    )}
                  </span>
                  <span>${((item.selectedVariant ? item.selectedVariant.price : item.product.price) * (item.isSubscription ? 0.9 : 1) * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            
            <div style={{ margin: '1.5rem 0', borderTop: '1px solid var(--panel-border)', paddingTop: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <input 
                  type="text" 
                  placeholder="Promo Code" 
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                  style={{ flex: 1, padding: '0.5rem', backgroundColor: '#222', border: '1px solid #444', color: 'white', borderRadius: '4px' }}
                />
                <button 
                  onClick={handleApplyPromo}
                  disabled={isApplyingPromo}
                  style={{ padding: '0.5rem 1rem', backgroundColor: '#444', border: 'none', color: 'white', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Apply
                </button>
              </div>
              {promoError && <p style={{ color: 'var(--red-primary)', fontSize: '0.85rem' }}>{promoError}</p>}
              {appliedCoupon && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--green-primary)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                  <span>✓ Code Applied ({appliedCoupon.code})</span>
                  <span>
                    -{appliedCoupon.type === 'percentage' ? `${appliedCoupon.value}%` : `$${appliedCoupon.value.toFixed(2)}`}
                  </span>
                </div>
              )}
            </div>

            {/* Gift Card Section */}
            <div style={{ margin: '1.5rem 0', borderTop: '1px solid var(--panel-border)', paddingTop: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <input 
                  type="text" 
                  placeholder="Gift Card Code" 
                  value={giftCardCodeInput}
                  onChange={(e) => setGiftCardCodeInput(e.target.value.toUpperCase())}
                  style={{ flex: 1, padding: '0.5rem', backgroundColor: '#222', border: '1px solid #444', color: 'white', borderRadius: '4px' }}
                />
                <button 
                  onClick={handleApplyGiftCard}
                  disabled={isApplyingGiftCard}
                  style={{ padding: '0.5rem 1rem', backgroundColor: '#444', border: 'none', color: 'white', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Apply
                </button>
              </div>
              {giftCardError && <p style={{ color: 'var(--red-primary)', fontSize: '0.85rem' }}>{giftCardError}</p>}
              {appliedGiftCard && (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--green-primary)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                    <span>✓ Gift Card Applied ({appliedGiftCard.code})</span>
                    <span>
                      -${giftCardAmountToUse.toFixed(2)}
                    </span>
                  </div>
                  <div style={{ textAlign: 'right', color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.2rem' }}>
                    Remaining Balance: ${(appliedGiftCard.balance - giftCardAmountToUse).toFixed(2)}
                  </div>
                </>
              )}
            </div>

            {/* Rewards Section */}
            {user && maxPointsAvailable > 0 && (
              <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid #333' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--gold-primary)' }}>Wicked Rewards</h3>
                <p style={{ fontSize: '0.9rem', color: '#ccc', marginBottom: '1rem' }}>
                  You have <strong>{maxPointsAvailable} points</strong> available (${(maxPointsAvailable * 0.05).toFixed(2)} value).<br/>
                  <small>(100 points = $5.00)</small>
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label htmlFor="pointsSlider" style={{ fontSize: '0.9rem', color: '#aaa' }}>
                    Redeem: {pointsToRedeem} points (-${pointsDiscountValue.toFixed(2)})
                  </label>
                  <input 
                    type="range" 
                    id="pointsSlider"
                    min="0" 
                    max={Math.min(maxPointsAvailable, Math.floor(baseTotal / 0.05))} 
                    step="20"
                    value={pointsToRedeem}
                    onChange={(e) => setPointsToRedeem(Number(e.target.value))}
                    style={{ accentColor: 'var(--gold-primary)' }}
                  />
                </div>
              </div>
            )}

            {/* Total Section */}
            <div className={styles.summaryRow} style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #444', fontWeight: 'bold', fontSize: '1.2rem', color: 'white' }}>
              <span>Total</span>
              <span>${finalTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
