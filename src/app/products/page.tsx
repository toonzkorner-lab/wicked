import { getProducts, getUniqueCategories } from '@/lib/data';
import ProductCard from '@/components/ProductCard';
import CategorySidebar from '@/components/CategorySidebar';
import styles from '../[category]/page.module.css';

export default async function AllProductsPage({
  searchParams
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  let products = await getProducts();
  const categories = await getUniqueCategories();

  const resolvedSearch = await searchParams;
  const minPrice = resolvedSearch.minPrice as string | undefined;
  const maxPrice = resolvedSearch.maxPrice as string | undefined;
  const minRating = resolvedSearch.minRating as string | undefined;
  const tags = resolvedSearch.tags as string | undefined;
  const sort = resolvedSearch.sort as string | undefined;

  if (minPrice) products = products.filter(p => p.price >= Number(minPrice));
  if (maxPrice) products = products.filter(p => p.price <= Number(maxPrice));
  if (minRating) products = products.filter(p => (p as any).rating >= Number(minRating));
  
  if (tags) {
    const tagList = tags.split(',');
    products = products.filter(p => p.tags && tagList.every(t => p.tags!.includes(t)));
  }

  if (sort === 'price_asc') products.sort((a, b) => a.price - b.price);
  else if (sort === 'price_desc') products.sort((a, b) => b.price - a.price);
  else if (sort === 'newest') products.sort((a, b) => new Date((b as any).createdAt || 0).getTime() - new Date((a as any).createdAt || 0).getTime());


  return (
    <main className={styles.main}>
      <div className={styles.header}>
        <h1 className="brand-font" style={{ fontSize: '3rem', color: 'var(--red-light)', textShadow: '0 0 20px rgba(244, 67, 54, 0.4)' }}>
          ALL PRODUCTS
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginTop: '1rem' }}>
          Browse our entire collection.
        </p>
      </div>

      <div className={styles.container}>
        <CategorySidebar categories={categories} />
        
        <div className={styles.gridContainer}>
          <div className={styles.grid}>
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
