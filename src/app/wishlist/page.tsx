import { getFavorites } from '@/actions/favorites';
import ProductCard from '@/components/ProductCard';
import styles from './page.module.css';
import { getAuthSession } from '@/actions/auth';
import { redirect } from 'next/navigation';

export const metadata = {
  title: 'My Wishlist | Wicked Smokes',
  description: 'Your favorite smoking accessories.',
};

export default async function WishlistPage() {
  const user = await getAuthSession();
  
  if (!user) {
    redirect('/login?redirect=/wishlist');
  }

  const favorites = await getFavorites();

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>My Wishlist</h1>
      
      {favorites.length === 0 ? (
        <div className={styles.emptyState}>
          <p>You haven't saved any items yet.</p>
          <a href="/products" className={styles.browseBtn}>Browse Products</a>
        </div>
      ) : (
        <div className={styles.grid}>
          {favorites.map(product => (
            <ProductCard key={product.id} product={product as any} />
          ))}
        </div>
      )}
    </main>
  );
}
