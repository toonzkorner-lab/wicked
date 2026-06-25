"use client";

import { useState } from 'react';
import { deleteCoupon } from '@/actions/coupons';

export default function DeleteCouponButton({ id }: { id: string }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this coupon?')) {
      setIsDeleting(true);
      const result = await deleteCoupon(id);
      if (!result.success) {
        alert(result.error || 'Failed to delete coupon');
        setIsDeleting(false);
      }
    }
  };

  return (
    <button 
      onClick={handleDelete} 
      disabled={isDeleting}
      style={{
        backgroundColor: 'var(--red-primary)',
        color: 'white',
        border: 'none',
        padding: '0.4rem 0.8rem',
        borderRadius: '4px',
        cursor: isDeleting ? 'not-allowed' : 'pointer',
        fontSize: '0.8rem',
        marginLeft: '0.5rem'
      }}
    >
      {isDeleting ? 'Deleting...' : 'Delete'}
    </button>
  );
}
