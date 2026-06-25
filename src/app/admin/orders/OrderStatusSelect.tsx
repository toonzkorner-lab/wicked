"use client";

import { useState } from 'react';
import { updateOrderStatus } from '@/actions/orders';
import { useRouter } from 'next/navigation';

export default function OrderStatusSelect({ orderId, initialStatus }: { orderId: string, initialStatus: string }) {
  const [isUpdating, setIsUpdating] = useState(false);
  const router = useRouter();

  const handleChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    setIsUpdating(true);
    const newStatus = e.target.value as any;
    const result = await updateOrderStatus(orderId, newStatus);
    
    if (result.success) {
      router.refresh(); // Refresh the page to show new status globally
    }
    setIsUpdating(false);
  };

  return (
    <select 
      value={initialStatus} 
      onChange={handleChange} 
      disabled={isUpdating}
      style={{
        padding: '0.4rem',
        borderRadius: '4px',
        background: 'rgba(0,0,0,0.5)',
        color: 'white',
        border: '1px solid var(--panel-border)',
        cursor: 'pointer'
      }}
    >
      <option value="Pending">Pending</option>
      <option value="Processing">Processing</option>
      <option value="Shipped">Shipped</option>
      <option value="Delivered">Delivered</option>
      <option value="Cancelled">Cancelled</option>
    </select>
  );
}
