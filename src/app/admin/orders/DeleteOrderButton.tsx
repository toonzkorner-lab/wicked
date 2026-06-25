"use client";

import { useState } from 'react';
import { deleteOrder } from '@/actions/orders';
import { useRouter } from 'next/navigation';

export default function DeleteOrderButton({ orderId }: { orderId: string }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    if (confirm('Are you sure you want to permanently delete this order?')) {
      setIsDeleting(true);
      const result = await deleteOrder(orderId);
      if (!result.success) {
        alert(result.error || 'Failed to delete order');
        setIsDeleting(false);
      } else {
        router.refresh();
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
        marginLeft: '0.5rem',
        opacity: isDeleting ? 0.7 : 1
      }}
    >
      {isDeleting ? 'Deleting...' : 'Delete'}
    </button>
  );
}
