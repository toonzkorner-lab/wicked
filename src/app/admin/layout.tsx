"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './layout.module.css';
import { useState, useEffect } from 'react';

import { useAuth } from '@/context/AuthContext';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [isChecking, setIsChecking] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    if (user && ['admin', 'manager', 'owner'].includes(user.role || '')) {
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
    }
    setIsChecking(false);
  }, [user]);

  if (isChecking) {
    return <div className={styles.loading}>Loading Admin...</div>;
  }

  // If not authenticated redirect to global login
  if (!isAuthenticated) {
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
    return null;
  }

  const handleLogout = () => {
    logout();
  };

  return (
    <div className={styles.adminLayout}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <h2 className="brand-font">WS Admin</h2>
        </div>
        <nav className={styles.nav}>
          <Link 
            href="/admin" 
            className={`${styles.navLink} ${pathname === '/admin' ? styles.active : ''}`}
          >
            Dashboard
          </Link>
          <Link 
            href="/admin/products" 
            className={`${styles.navLink} ${pathname === '/admin/products' ? styles.active : ''}`}
          >
            Products
          </Link>
          <Link 
            href="/admin/products/new" 
            className={`${styles.navLink} ${pathname === '/admin/products/new' ? styles.active : ''}`}
            style={{ paddingLeft: '2rem', fontSize: '0.9rem', opacity: 0.8 }}
          >
            + Add Product
          </Link>
          <Link 
            href="/admin/users" 
            className={`${styles.navLink} ${pathname.includes('/admin/users') ? styles.active : ''}`}
          >
            Users & Roles
          </Link>
          <Link 
            href="/admin/orders" 
            className={`${styles.navLink} ${pathname.includes('/admin/orders') ? styles.active : ''}`}
          >
            Orders (Mock)
          </Link>
          <Link 
            href="/admin/coupons" 
            className={`${styles.navLink} ${pathname.includes('/admin/coupons') ? styles.active : ''}`}
          >
            Coupons & Promos
          </Link>
          <Link 
            href="/admin/gift-cards" 
            className={`${styles.navLink} ${pathname.includes('/admin/gift-cards') ? styles.active : ''}`}
          >
            Gift Cards
          </Link>
        </nav>
        <div className={styles.logoutWrapper}>
          <button onClick={handleLogout} className={styles.logoutBtn}>Logout</button>
          <Link href="/" className={styles.storeLink}>Back to Store</Link>
        </div>
      </aside>
      <main className={styles.mainContent}>
        {children}
      </main>
    </div>
  );
}
