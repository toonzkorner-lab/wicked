"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { updateUserRole, User } from '@/actions/auth';
import Link from 'next/link';
import styles from '../../../products/new/page.module.css';

export default function EditUserForm({ user }: { user: Omit<User, 'password'> }) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    
    const formData = new FormData(e.currentTarget);
    const newRole = formData.get('role') as 'customer' | 'admin' | 'manager' | 'owner';
    
    const result = await updateUserRole(user.id, newRole);
    
    if (result.success) {
      router.push('/admin/users');
    } else {
      setError(result.error || 'Failed to update role');
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Edit User Permissions</h1>
        <Link href="/admin/users" className={styles.backBtn}>&larr; Back to Users</Link>
      </div>

      <form className={`${styles.form} solid-panel`} onSubmit={handleSubmit}>
        {error && <div style={{ color: 'var(--red-light)', marginBottom: '1rem' }}>{error}</div>}
        
        <div className={styles.formGroup}>
          <label>Name</label>
          <input type="text" value={user.name} disabled className={styles.input} style={{ opacity: 0.7 }} />
        </div>

        <div className={styles.formGroup}>
          <label>Email</label>
          <input type="email" value={user.email} disabled className={styles.input} style={{ opacity: 0.7 }} />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="role">Role / Permissions</label>
          <select id="role" name="role" defaultValue={user.role} required className={styles.input}>
            <option value="customer">Customer (Standard)</option>
            <option value="manager">Manager (Can view and edit orders/products)</option>
            <option value="admin">Admin (Can manage users and store)</option>
            <option value="owner">Owner (Full unrestricted access)</option>
          </select>
        </div>

        <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
          {isSubmitting ? 'Saving Changes...' : 'Save Role'}
        </button>
      </form>
    </div>
  );
}
