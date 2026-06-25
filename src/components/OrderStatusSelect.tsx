"use client";

import { updateOrderStatus } from '@/actions/admin';
import { useToast } from '@/context/ToastContext';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function OrderStatusSelect({ orderId, initialStatus }: { orderId: string, initialStatus: string }) {
  const [status, setStatus] = useState(initialStatus);
  const [isUpdating, setIsUpdating] = useState(false);
  const { showToast } = useToast();
  const router = useRouter();

  const handleChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newStatus = e.target.value;
    setStatus(newStatus);
    setIsUpdating(true);
    
    try {
      const res = await updateOrderStatus(orderId, newStatus);
      if (res?.success) {
        showToast(`Order ${orderId} status updated to ${newStatus}`, "success");
        router.refresh();
      } else {
        showToast(res?.error || "Failed to update status", "error");
        setStatus(initialStatus);
      }
    } catch (err: any) {
      showToast(err.message || "Failed to update status", "error");
      setStatus(initialStatus);
    }
    
    setIsUpdating(false);
  };

  return (
    <select 
      value={status} 
      onChange={handleChange} 
      disabled={isUpdating}
      style={{
        padding: '6px',
        borderRadius: '4px',
        backgroundColor: 'var(--panel-bg)',
        color: 'var(--text-color)',
        border: '1px solid var(--panel-border)',
        cursor: isUpdating ? 'not-allowed' : 'pointer',
        textTransform: 'capitalize'
      }}
    >
      <option value="pending">Pending</option>
      <option value="processing">Processing</option>
      <option value="shipped">Shipped</option>
      <option value="delivered">Delivered</option>
      <option value="cancelled">Cancelled</option>
    </select>
  );
}
