'use client';

import { useState } from 'react';
import { purchaseGiftCard } from '@/actions/giftcards';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

const AMOUNTS = [25, 50, 100];

export default function GiftCardsPage() {
  const [selectedAmount, setSelectedAmount] = useState<number>(50);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [successCode, setSuccessCode] = useState<string | null>(null);
  
  const { user } = useAuth();
  const { showToast } = useToast();

  const handlePurchase = async () => {
    if (!email) {
      alert('Please enter an email address.');
      return;
    }
    setLoading(true);
    try {
      const code = await purchaseGiftCard(selectedAmount, email, user?.id);
      setSuccessCode(code);
    } catch (error) {
      console.error(error);
      alert('Failed to purchase gift card.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (successCode) {
      navigator.clipboard.writeText(successCode);
      showToast('Gift card code copied to clipboard!', 'success');
    }
  };

  if (successCode) {
    return (
      <main style={{ padding: '4rem 1rem', display: 'flex', justifyContent: 'center' }}>
        <div className="solid-panel" style={{ maxWidth: '500px', width: '100%', padding: '3rem 2rem', textAlign: 'center' }}>
          <div style={{ fontSize: '64px', margin: '0 auto 1.5rem' }}>✅</div>
          <h1 className="brand-font" style={{ marginBottom: '1rem', fontSize: '2.5rem' }}>Success!</h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Your gift card has been securely generated.</p>
          
          <div style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem', border: '1px solid var(--panel-border)', position: 'relative' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Gift Card Code</p>
            <p style={{ color: 'var(--green-primary)', fontSize: '2.2rem', fontWeight: 'bold', fontFamily: 'monospace', letterSpacing: '2px', wordBreak: 'break-all' }}>{successCode}</p>
            <button 
              onClick={handleCopy}
              style={{
                marginTop: '1rem',
                padding: '0.5rem 1rem',
                backgroundColor: 'var(--gold-primary)',
                color: 'black',
                border: 'none',
                borderRadius: '4px',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontSize: '0.9rem'
              }}
            >
              📋 Copy Code
            </button>
          </div>
          
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.9rem' }}>
            An email with instructions will be sent to <strong style={{color: 'white'}}>{email}</strong> shortly.
            {user && " It has also been saved to your profile."}
          </p>
          
          <button 
            onClick={() => setSuccessCode(null)}
            style={{ width: '100%', padding: '1rem', backgroundColor: 'var(--panel-bg)', color: 'white', border: '1px solid var(--panel-border)', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem' }}
          >
            Buy Another Card
          </button>
        </div>
      </main>
    );
  }

  return (
    <main style={{ padding: '4rem 1rem', display: 'flex', justifyContent: 'center' }}>
      <div className="solid-panel" style={{ maxWidth: '600px', width: '100%', padding: '2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ display: 'inline-flex', padding: '1rem', borderRadius: '50%', backgroundColor: 'rgba(0, 255, 102, 0.1)', marginBottom: '1.5rem' }}>
            <div style={{ fontSize: '40px' }}>🎁</div>
          </div>
          <h1 className="brand-font" style={{ marginBottom: '1rem', fontSize: '2.5rem' }}>Digital Gift Cards</h1>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
            Give the perfect gift. Our digital gift cards are delivered instantly via email and can be applied to any premium product in our store.
          </p>
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ color: 'white', marginBottom: '1rem', fontSize: '1.1rem' }}>Select Amount</h3>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {AMOUNTS.map((amount) => (
              <button
                key={amount}
                type="button"
                onClick={() => setSelectedAmount(amount)}
                style={{
                  flex: '1 1 calc(25% - 1rem)',
                  minWidth: '80px',
                  padding: '1.2rem',
                  fontSize: '1.2rem',
                  fontWeight: 'bold',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  backgroundColor: selectedAmount === amount ? 'var(--green-primary)' : 'rgba(0,0,0,0.2)',
                  color: selectedAmount === amount ? 'black' : 'white',
                  border: `1px solid ${selectedAmount === amount ? 'var(--green-primary)' : 'var(--panel-border)'}`,
                  transition: 'all 0.2s ease'
                }}
              >
                ${amount}
              </button>
            ))}
            <div style={{ flex: '1 1 calc(25% - 1rem)', minWidth: '100px', display: 'flex', alignItems: 'center' }}>
              <span style={{ position: 'absolute', marginLeft: '15px', color: 'white', fontWeight: 'bold', fontSize: '1.2rem' }}>$</span>
              <input
                type="number"
                min="1"
                placeholder="Custom"
                value={!AMOUNTS.includes(selectedAmount) ? selectedAmount : ''}
                onChange={(e) => setSelectedAmount(Number(e.target.value) || 0)}
                style={{
                  width: '100%',
                  padding: '1.2rem 1.2rem 1.2rem 2.2rem',
                  fontSize: '1.2rem',
                  fontWeight: 'bold',
                  borderRadius: '8px',
                  backgroundColor: !AMOUNTS.includes(selectedAmount) && selectedAmount > 0 ? 'rgba(0,200,83,0.1)' : 'rgba(0,0,0,0.2)',
                  color: 'white',
                  border: `1px solid ${!AMOUNTS.includes(selectedAmount) && selectedAmount > 0 ? 'var(--green-primary)' : 'var(--panel-border)'}`,
                  transition: 'all 0.2s ease',
                  outline: 'none'
                }}
              />
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '2.5rem' }}>
          <label style={{ display: 'block', color: 'white', marginBottom: '0.8rem', fontSize: '1.1rem' }}>Recipient Email</label>
          <input
            type="email"
            placeholder="friend@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: '100%', padding: '1.2rem', borderRadius: '8px', backgroundColor: 'rgba(0,0,0,0.3)', border: '1px solid var(--panel-border)', color: 'white', fontSize: '1rem' }}
          />
        </div>

        <button 
          onClick={handlePurchase}
          disabled={loading || !email}
          style={{ 
            width: '100%', 
            padding: '1.2rem', 
            backgroundColor: loading || !email ? '#333' : 'var(--green-primary)', 
            color: loading || !email ? '#888' : 'black', 
            fontSize: '1.2rem', 
            fontWeight: 'bold', 
            border: 'none', 
            borderRadius: '8px', 
            cursor: loading || !email ? 'not-allowed' : 'pointer',
            transition: 'background-color 0.2s'
          }}
        >
          {loading ? 'Processing...' : `Buy Now - $${selectedAmount}`}
        </button>
      </div>
    </main>
  );
}
