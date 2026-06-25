"use client";

import styles from './page.module.css';

export default function DeleteButton({ productId }: { productId: string }) {
  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this product?')) {
      alert('Delete functionality to be implemented');
      // await deleteProduct(productId);
    }
  };

  return (
    <button onClick={handleDelete} className={styles.deleteBtn}>
      Delete
    </button>
  );
}
