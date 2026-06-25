"use client";

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <main style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div className="solid-panel" style={{ maxWidth: '600px', width: '100%', padding: '4rem 2rem', textAlign: 'center' }}>
        <h1 className="brand-font" style={{ color: 'var(--green-primary)', fontSize: '3rem', marginBottom: '1rem' }}>Order Confirmed!</h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
          Thank you for shopping at Wicked Smokes.
        </p>
        
        {orderId && (
          <div style={{ background: 'rgba(0,0,0,0.5)', padding: '1.5rem', borderRadius: '4px', marginBottom: '2rem' }}>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>Order ID</p>
            <p style={{ margin: 0, fontSize: '1.2rem', fontWeight: 'bold' }}>{orderId}</p>
          </div>
        )}

        <Link 
          href="/" 
          style={{ 
            display: 'inline-block', 
            padding: '1rem 2rem', 
            backgroundColor: 'var(--green-primary)', 
            color: '#000', 
            textDecoration: 'none', 
            fontWeight: 'bold', 
            borderRadius: '4px' 
          }}
        >
          Continue Shopping
        </Link>
      </div>
    </main>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>}>
      <SuccessContent />
    </Suspense>
  );
}
