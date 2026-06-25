"use client";

import { useState, useEffect } from 'react';

interface Variant {
  id: string;
  name: string;
  price: number;
}

export default function VariantEditor({ initialVariantsStr }: { initialVariantsStr?: string | null }) {
  const [variants, setVariants] = useState<Variant[]>([]);

  useEffect(() => {
    if (initialVariantsStr) {
      try {
        setVariants(JSON.parse(initialVariantsStr));
      } catch (e) {
        console.error("Failed to parse variants JSON", e);
      }
    }
  }, [initialVariantsStr]);

  const addVariant = () => {
    setVariants([...variants, { id: Date.now().toString(), name: '', price: 0 }]);
  };

  const removeVariant = (index: number) => {
    setVariants(variants.filter((_, i) => i !== index));
  };

  const updateVariant = (index: number, field: keyof Variant, value: any) => {
    const newVariants = [...variants];
    newVariants[index] = { ...newVariants[index], [field]: value };
    setVariants(newVariants);
  };

  return (
    <div style={{ marginBottom: '1.5rem', padding: '1rem', background: '#111', border: '1px solid #333', borderRadius: '8px' }}>
      <label style={{ display: 'block', marginBottom: '1rem', fontWeight: 'bold' }}>Product Variants</label>
      
      {/* Hidden input to store the JSON string so the form submission naturally picks it up */}
      <input type="hidden" name="variants" value={variants.length > 0 ? JSON.stringify(variants) : ''} />

      {variants.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
          {variants.map((variant, index) => (
            <div key={variant.id} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', background: '#222', padding: '0.5rem', borderRadius: '4px' }}>
              <input 
                type="text" 
                placeholder="Variant Name (e.g. 1 Gram)" 
                value={variant.name} 
                onChange={(e) => updateVariant(index, 'name', e.target.value)}
                style={{ flex: 2, padding: '0.5rem', background: '#333', border: 'none', color: 'white', borderRadius: '4px' }}
                required
              />
              <input 
                type="number" 
                placeholder="Price" 
                step="0.01"
                min="0"
                value={variant.price === 0 && variant.name === '' ? '' : variant.price} 
                onChange={(e) => updateVariant(index, 'price', parseFloat(e.target.value) || 0)}
                style={{ flex: 1, padding: '0.5rem', background: '#333', border: 'none', color: 'white', borderRadius: '4px' }}
                required
              />
              <button 
                type="button" 
                onClick={() => removeVariant(index)}
                style={{ background: '#f44336', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                X
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '1rem' }}>No variants added. The base price will be used.</p>
      )}

      <button 
        type="button" 
        onClick={addVariant}
        style={{ background: '#4CAF50', color: 'black', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
      >
        + Add Variant
      </button>
    </div>
  );
}
