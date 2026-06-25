'use client';

import Link from 'next/link';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useState } from 'react';
import styles from './CategorySidebar.module.css';

export default function CategorySidebar({ 
  categories, 
  availableTags = [] 
}: { 
  categories: { name: string, subcategories: string[] }[],
  availableTags?: string[]
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [minRating, setMinRating] = useState(searchParams.get('minRating') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || '');

  const currentTags = searchParams.get('tags')?.split(',') || [];

  const toggleTag = (tag: string) => {
    const newTags = currentTags.includes(tag) 
      ? currentTags.filter(t => t !== tag)
      : [...currentTags, tag];
    
    const params = new URLSearchParams(searchParams.toString());
    if (newTags.length > 0) {
      params.set('tags', newTags.join(','));
    } else {
      params.delete('tags');
    }
    router.push(`${pathname}?${params.toString()}`);
  };

  const applyFilters = () => {
    const params = new URLSearchParams(searchParams.toString());
    if (minPrice) params.set('minPrice', minPrice);
    else params.delete('minPrice');
    
    if (maxPrice) params.set('maxPrice', maxPrice);
    else params.delete('maxPrice');

    if (minRating) params.set('minRating', minRating);
    else params.delete('minRating');

    if (sort) params.set('sort', sort);
    else params.delete('sort');

    router.push(`${pathname}?${params.toString()}`);
    setIsOpen(false);
  };

  return (
    <div>
      <button className={styles.mobileToggle} onClick={() => setIsOpen(true)}>
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="4" y1="21" x2="4" y2="14"></line>
          <line x1="4" y1="10" x2="4" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="12"></line>
          <line x1="12" y1="8" x2="12" y2="3"></line>
          <line x1="20" y1="21" x2="20" y2="16"></line>
          <line x1="20" y1="12" x2="20" y2="3"></line>
          <line x1="1" y1="14" x2="7" y2="14"></line>
          <line x1="9" y1="8" x2="15" y2="8"></line>
          <line x1="17" y1="16" x2="23" y2="16"></line>
        </svg>
        Filters & Categories
      </button>

      {isOpen && <div className={styles.overlay} onClick={() => setIsOpen(false)} />}

      <aside className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>
        <div className={styles.sidebarHeader}>
          <h2>Filters</h2>
          <button className={styles.closeButton} onClick={() => setIsOpen(false)}>✕</button>
        </div>

        <div className={styles.sidebarContent}>
          <div className={styles.filterSection}>
            <h3>Advanced Filters</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
              <label style={{ fontSize: '0.9rem', color: '#ccc' }}>Price Range</label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input type="number" placeholder="Min $" value={minPrice} onChange={e => setMinPrice(e.target.value)} style={{ width: '100%', padding: '0.5rem', background: '#1a1a1a', border: '1px solid #333', color: '#fff', borderRadius: '4px' }} />
                <input type="number" placeholder="Max $" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} style={{ width: '100%', padding: '0.5rem', background: '#1a1a1a', border: '1px solid #333', color: '#fff', borderRadius: '4px' }} />
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
              <label style={{ fontSize: '0.9rem', color: '#ccc' }}>Rating</label>
              <select value={minRating} onChange={e => setMinRating(e.target.value)} style={{ padding: '0.5rem', background: '#1a1a1a', border: '1px solid #333', color: '#fff', borderRadius: '4px' }}>
                <option value="">Any</option>
                <option value="4">4+ Stars</option>
                <option value="3">3+ Stars</option>
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
              <label style={{ fontSize: '0.9rem', color: '#ccc' }}>Sort By</label>
              <select value={sort} onChange={e => setSort(e.target.value)} style={{ padding: '0.5rem', background: '#1a1a1a', border: '1px solid #333', color: '#fff', borderRadius: '4px' }}>
                <option value="">Recommended</option>
                <option value="newest">Newest Arrivals</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>
            <button onClick={applyFilters} style={{ width: '100%', padding: '0.5rem', background: 'var(--red-primary)', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
              Apply Filters
            </button>
          </div>

          {availableTags.length > 0 && (
            <div className={styles.filterSection}>
              <h3>Filter by Tags</h3>
              <div className={styles.tagList}>
                {availableTags.map(tag => (
                  <label key={tag} className={styles.tagLabel}>
                    <input 
                      type="checkbox" 
                      checked={currentTags.includes(tag)}
                      onChange={() => toggleTag(tag)}
                      className={styles.tagCheckbox}
                    />
                    {tag}
                  </label>
                ))}
              </div>
            </div>
          )}

          <div className={styles.filterSection}>
            <h3>All Categories</h3>
            <ul className={styles.filterList}>
              <li>
                <Link href="/products" className={styles.categoryLink} onClick={() => setIsOpen(false)}>All Products</Link>
              </li>
              {categories.map(cat => (
                <li key={cat.name} className={styles.categoryGroup}>
                  <Link href={`/${cat.name}`} className={styles.categoryLink} style={{ textTransform: 'capitalize', fontWeight: 'bold' }} onClick={() => setIsOpen(false)}>
                    {cat.name}
                  </Link>
                  {cat.subcategories.length > 0 && (
                    <ul className={styles.subList}>
                      {cat.subcategories.map(sub => (
                        <li key={sub}>
                          <Link href={`/${cat.name}?sub=${sub}`} className={styles.subcategoryLink} style={{ textTransform: 'capitalize' }} onClick={() => setIsOpen(false)}>
                            {sub.replace(/-/g, ' ')}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>
    </div>
  );
}
