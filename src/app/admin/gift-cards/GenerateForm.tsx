'use client';

import { useState } from 'react';
import { generateAdminGiftCard } from '@/actions/admin-giftcards';
import { useToast } from '@/context/ToastContext';

export default function GenerateForm() {
  const [amount, setAmount] = useState(50);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const code = await generateAdminGiftCard(amount);
      showToast(`Successfully generated code: ${code}`);
    } catch (error) {
      showToast('Failed to generate gift card', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.3)', borderRadius: '4px', border: '1px solid var(--panel-border)' }}>
        <span style={{ padding: '0.5rem 1rem', color: 'var(--text-muted)' }}>$</span>
        <input 
          type="number" 
          value={amount} 
          onChange={(e) => setAmount(Number(e.target.value))}
          style={{ 
            background: 'transparent', 
            border: 'none', 
            color: 'white', 
            padding: '0.5rem', 
            width: '100px',
            fontSize: '1.1rem',
            outline: 'none'
          }} 
          min={1}
        />
      </div>
      <button 
        onClick={handleGenerate}
        disabled={loading}
        style={{
          padding: '0.6rem 1.5rem',
          backgroundColor: 'var(--green-primary)',
          color: 'black',
          border: 'none',
          borderRadius: '4px',
          fontWeight: 'bold',
          cursor: loading ? 'not-allowed' : 'pointer',
          opacity: loading ? 0.7 : 1
        }}
      >
        {loading ? 'Generating...' : 'Generate Code'}
      </button>
    </div>
  );
}
