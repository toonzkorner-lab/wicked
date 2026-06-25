"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { editProduct } from '@/actions/admin';
import { Product } from '@/lib/data';
import Link from 'next/link';
import styles from '../../new/page.module.css';
import VariantEditor from '@/components/admin/VariantEditor';

export default function EditProductForm({ product }: { product: Product }) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    await editProduct(product.id, formData);
    
    router.push('/admin/products');
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Edit Product</h1>
        <Link href="/admin/products" className={styles.backBtn}>&larr; Back to Products</Link>
      </div>

      <form className={`${styles.form} solid-panel`} onSubmit={handleSubmit} encType="multipart/form-data">
        <div className={styles.formGroup}>
          <label htmlFor="name">Product Name</label>
          <input type="text" id="name" name="name" defaultValue={product.name} required className={styles.input} />
        </div>

        <div className={styles.row}>
          <div className={styles.formGroup}>
            <label htmlFor="price">Price ($)</label>
            <input type="number" id="price" name="price" step="0.01" min="0" defaultValue={product.price} required className={styles.input} />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="inventory">Inventory Qty</label>
            <input type="number" id="inventory" name="inventory" defaultValue={product.inventory ?? 10} min="0" required className={styles.input} />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="category">Category</label>
            <select id="category" name="category" defaultValue={product.category} required className={styles.input}>
              <option value="glass">Glass & Rigs</option>
              <option value="vapes">Vapes & Pens</option>
              <option value="flower">Flower & Prerolls</option>
              <option value="nicotine">Nicotine</option>
              <option value="edibles">Edibles</option>
              <option value="accessories">Accessories</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="subcategory">Subcategory Slug</label>
            <input type="text" id="subcategory" name="subcategory" defaultValue={product.subcategory} required className={styles.input} />
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.formGroup}>
            <label htmlFor="badge">Badge</label>
            <select id="badge" name="badge" defaultValue={product.badge || ''} className={styles.input}>
              <option value="">(None)</option>
              <option value="Best Seller">Best Seller</option>
              <option value="New">New</option>
              <option value="Premium">Premium</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="tags">Tags (comma separated)</label>
            <input type="text" id="tags" name="tags" defaultValue={product.tags || ''} className={styles.input} placeholder="Glass, Percolator, Beaker" />
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.formGroup}>
            <label htmlFor="imageFile">Product Image (Upload new to replace)</label>
            <input type="file" id="imageFile" name="imageFile" accept="image/*" className={styles.input} />
            <span className={styles.hint}>Current: {product.image.split('/').pop()}</span>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="videoFile">Product Video (Upload new to replace)</label>
            <input type="file" id="videoFile" name="videoFile" accept="video/*" className={styles.input} />
            <span className={styles.hint}>
              Current: {product.video ? product.video.split('/').pop() : 'No video attached'}
            </span>
          </div>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="galleryURLs">Additional Gallery Image URLs (comma-separated)</label>
          <textarea 
            id="galleryURLs" 
            name="galleryURLs" 
            rows={3} 
            defaultValue={product.gallery?.join(', ') || ''} 
            className={styles.textarea} 
            placeholder="https://example.com/img1.jpg, https://example.com/img2.jpg" 
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="description">Description</label>
          <textarea id="description" name="description" rows={4} defaultValue={product.description} required className={styles.textarea} />
        </div>

        <VariantEditor initialVariantsStr={(product as any).variants} />

        <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <input 
            type="checkbox" 
            id="isSubscriptionEligible" 
            name="isSubscriptionEligible" 
            defaultChecked={(product as any).isSubscriptionEligible} 
            style={{ width: '20px', height: '20px', cursor: 'pointer' }}
          />
          <label htmlFor="isSubscriptionEligible" style={{ marginBottom: 0, cursor: 'pointer' }}>Subscription Eligible (Subscribe & Save 10%)</label>
        </div>

        <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
          {isSubmitting ? 'Saving Changes...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
}
