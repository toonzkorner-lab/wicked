"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import styles from './Navbar.module.css';
import { useState, useEffect } from 'react';
import { FaHeart } from 'react-icons/fa';
import { searchProductsQuick } from '@/actions/search';

export default function Navbar() {
  const { itemCount } = useCart();
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (searchQuery.trim()) {
        setIsSearching(true);
        try {
          const results = await searchProductsQuick(searchQuery);
          setSearchResults(results);
        } catch (error) {
          console.error(error);
        } finally {
          setIsSearching(false);
        }
      } else {
        setSearchResults([]);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setIsMobileMenuOpen(false);
    }
  };

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <nav className={styles.navbar}>
      <div className={styles.logoRow}>
        <Link 
          href="/" 
          className={styles.logoLink}
          onClick={(e) => {
            if (window.location.pathname === '/') {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        >
          <Image src="/logo.png" alt="Wicked Smokes Logo" className={styles.logoImg} width={1920} height={200} priority />
        </Link>
      </div>
      <div className={styles.container}>
        <div className={styles.bottomRow}>
          <div className={styles.hamburger} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            <span className={styles.hamburgerLine}></span>
            <span className={styles.hamburgerLine}></span>
            <span className={styles.hamburgerLine}></span>
          </div>

          <div className={`${styles.links} ${isMobileMenuOpen ? styles.mobileOpen : ''}`}>
            <form className={styles.mobileSearchForm} onSubmit={handleSearch}>
              <input 
                type="text" 
                placeholder="Search products..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={styles.searchInput}
                style={{ width: '100%' }}
              />
              <button type="submit" className={styles.searchBtn}>🔍</button>
              
              {searchQuery.trim() && searchResults.length > 0 && (
                <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: '#1a1a1a', border: '1px solid #333', zIndex: 1000, marginTop: '0.5rem', borderRadius: '4px', overflow: 'hidden', minWidth: '250px' }}>
                  {searchResults.map(p => (
                    <div 
                      key={p.id} 
                      style={{ padding: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', borderBottom: '1px solid #333' }}
                      onClick={() => {
                        router.push('/product/' + p.id);
                        setSearchQuery('');
                        setSearchResults([]);
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      {p.imageUrl && <Image src={p.imageUrl} alt={p.name} width={30} height={30} style={{ objectFit: 'cover', borderRadius: '2px' }} />}
                      <div style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontSize: '0.9rem', color: '#fff' }}>{p.name}</div>
                      <div style={{ color: 'var(--gold-primary)', fontSize: '0.9rem' }}>${p.price.toFixed(2)}</div>
                    </div>
                  ))}
                  <div 
                    style={{ padding: '0.5rem', textAlign: 'center', cursor: 'pointer', color: 'var(--gold-primary)', fontSize: '0.9rem' }}
                    onClick={handleSearch}
                  >
                    View all results
                  </div>
                </div>
              )}
            </form>
            <div className={styles.navItem}>
              <Link href="/" className={styles.link} onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
            </div>
            <div className={styles.navItem}>
              <Link href="/glass" className={styles.link} onClick={() => setIsMobileMenuOpen(false)}>Glass & Rigs</Link>
              <div className={styles.dropdown}>
                <Link href="/glass?sub=water-pipes" onClick={() => setIsMobileMenuOpen(false)}>Water Pipes</Link>
                <Link href="/glass?sub=hand-pipes" onClick={() => setIsMobileMenuOpen(false)}>Hand Pipes</Link>
                <Link href="/glass?sub=dab-rigs" onClick={() => setIsMobileMenuOpen(false)}>Dab Rigs</Link>
              </div>
            </div>
            <div className={styles.navItem}>
              <Link href="/vapes" className={styles.link} onClick={() => setIsMobileMenuOpen(false)}>Vapes & Pens</Link>
              <div className={styles.dropdown}>
                <Link href="/vapes?sub=batteries" onClick={() => setIsMobileMenuOpen(false)}>Batteries</Link>
                <Link href="/vapes?sub=disposables" onClick={() => setIsMobileMenuOpen(false)}>Disposables</Link>
                <Link href="/vapes?sub=vaporizers" onClick={() => setIsMobileMenuOpen(false)}>Vaporizers</Link>
              </div>
            </div>
            <div className={styles.navItem}>
              <Link href="/flower" className={styles.link} onClick={() => setIsMobileMenuOpen(false)}>Flower</Link>
              <div className={styles.dropdown}>
                <Link href="/flower?sub=indica" onClick={() => setIsMobileMenuOpen(false)}>Indica</Link>
                <Link href="/flower?sub=sativa" onClick={() => setIsMobileMenuOpen(false)}>Sativa</Link>
                <Link href="/flower?sub=hybrid" onClick={() => setIsMobileMenuOpen(false)}>Hybrid</Link>
                <Link href="/flower?sub=thca-flower" onClick={() => setIsMobileMenuOpen(false)}>THCA Flower</Link>
                <Link href="/flower?sub=prerolls" onClick={() => setIsMobileMenuOpen(false)}>Prerolls</Link>
              </div>
            </div>
            <div className={styles.navItem}>
              <Link href="/nicotine" className={styles.link} onClick={() => setIsMobileMenuOpen(false)}>Nicotine</Link>
              <div className={styles.dropdown}>
                <Link href="/nicotine?sub=disposables" onClick={() => setIsMobileMenuOpen(false)}>Disposables</Link>
                <Link href="/nicotine?sub=e-liquids" onClick={() => setIsMobileMenuOpen(false)}>E-Liquids</Link>
                <Link href="/nicotine?sub=pods" onClick={() => setIsMobileMenuOpen(false)}>Pods</Link>
              </div>
            </div>
            <div className={styles.navItem}>
              <Link href="/edibles" className={styles.link} onClick={() => setIsMobileMenuOpen(false)}>Edibles</Link>
              <div className={styles.dropdown}>
                <Link href="/edibles?sub=gummies" onClick={() => setIsMobileMenuOpen(false)}>Gummies</Link>
                <Link href="/edibles?sub=chocolates" onClick={() => setIsMobileMenuOpen(false)}>Chocolates</Link>
              </div>
            </div>
            <div className={styles.navItem}>
              <Link href="/accessories" className={styles.link} onClick={() => setIsMobileMenuOpen(false)}>Accessories</Link>
              <div className={styles.dropdown}>
                <Link href="/accessories?sub=grinders" onClick={() => setIsMobileMenuOpen(false)}>Grinders</Link>
                <Link href="/accessories?sub=bangers" onClick={() => setIsMobileMenuOpen(false)}>Bangers</Link>
                <Link href="/accessories?sub=cleaning" onClick={() => setIsMobileMenuOpen(false)}>Cleaning</Link>
              </div>
            </div>
            <div className={styles.navItem}>
              <Link href="/blog" className={styles.link} onClick={() => setIsMobileMenuOpen(false)}>Blog</Link>
            </div>
            <div className={styles.navItem}>
              <Link href="/gift-cards" className={styles.link} onClick={() => setIsMobileMenuOpen(false)} style={{ color: 'var(--gold-primary)' }}>Gift Cards</Link>
            </div>
          </div>

          <div className={styles.actions}>
            <form className={styles.searchForm} onSubmit={handleSearch} style={{ position: 'relative' }}>
              <input 
                type="text" 
                placeholder="Search products..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={styles.searchInput}
              />
              <button type="submit" className={styles.searchBtn}>🔍</button>
              
              {searchQuery.trim() && searchResults.length > 0 && (
                <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: '#1a1a1a', border: '1px solid #333', zIndex: 1000, marginTop: '0.5rem', borderRadius: '4px', overflow: 'hidden', minWidth: '250px' }}>
                  {searchResults.map(p => (
                    <div 
                      key={p.id} 
                      style={{ padding: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', borderBottom: '1px solid #333' }}
                      onClick={() => {
                        router.push('/product/' + p.id);
                        setSearchQuery('');
                        setSearchResults([]);
                      }}
                    >
                      {p.imageUrl && <Image src={p.imageUrl} alt={p.name} width={30} height={30} style={{ objectFit: 'cover', borderRadius: '2px' }} />}
                      <div style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontSize: '0.9rem', color: '#fff' }}>{p.name}</div>
                      <div style={{ color: 'var(--gold-primary)', fontSize: '0.9rem' }}>${p.price.toFixed(2)}</div>
                    </div>
                  ))}
                  <div 
                    style={{ padding: '0.5rem', textAlign: 'center', cursor: 'pointer', color: 'var(--gold-primary)', fontSize: '0.9rem' }}
                    onClick={handleSearch}
                  >
                    View all results
                  </div>
                </div>
              )}
            </form>
            
            <div className={styles.navItem}>
              {user ? (
                <>
                  <Link href="/profile" className={styles.userBtn}>👤 Profile</Link>
                  <div className={styles.dropdown} style={{ minWidth: '150px' }}>
                    <Link href="/profile">My Account</Link>
                    {['admin', 'manager', 'owner'].includes(user.role || '') && (
                      <Link href="/admin" style={{ color: 'var(--green-primary)' }}>Admin Panel</Link>
                    )}
                    <button onClick={logout} className={styles.logoutBtn}>Logout</button>
                  </div>
                </>
              ) : (
                <Link href="/login" className={styles.userBtn}>Sign In</Link>
              )}
            </div>
            
            <Link href="/wishlist" className={styles.cartBtn} style={{ marginRight: '0.5rem', background: 'transparent', border: '1px solid var(--gold-primary)', color: 'var(--gold-primary)' }}>
              <FaHeart style={{ marginRight: '5px' }} /> Wishlist
            </Link>
            <Link href="/cart" className={styles.cartBtn}>
              🛒 Cart ({itemCount})
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
