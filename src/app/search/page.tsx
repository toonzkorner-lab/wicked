import { prisma } from '@/lib/db';
import { getUniqueCategories } from '@/lib/data';
import ProductCard from '@/components/ProductCard';
import CategorySidebar from '@/components/CategorySidebar';
import styles from './page.module.css';
import { redirect } from 'next/navigation';

export default async function SearchPage({
  searchParams
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const resolvedParams = await searchParams;
  const q = resolvedParams.q as string;

  if (!q) {
    redirect('/');
  }

  let results = await prisma.product.findMany({
    where: {
      OR: [
        { name: { contains: q } }, 
        { description: { contains: q } },
        { category: { contains: q } }
      ]
    }
  });

  const minPrice = resolvedParams.minPrice as string | undefined;
  const maxPrice = resolvedParams.maxPrice as string | undefined;
  const minRating = resolvedParams.minRating as string | undefined;
  const tags = resolvedParams.tags as string | undefined;
  const sort = resolvedParams.sort as string | undefined;

  if (minPrice) results = results.filter(p => p.price >= Number(minPrice));
  if (maxPrice) results = results.filter(p => p.price <= Number(maxPrice));
  if (minRating) results = results.filter(p => (p as any).rating >= Number(minRating));

  if (tags) {
    const tagList = tags.split(',');
    results = results.filter(p => p.tags && tagList.every(t => p.tags!.includes(t)));
  }

  if (sort === 'price_asc') results.sort((a, b) => a.price - b.price);
  else if (sort === 'price_desc') results.sort((a, b) => b.price - a.price);
  else if (sort === 'newest') results.sort((a, b) => new Date((b as any).createdAt || 0).getTime() - new Date((a as any).createdAt || 0).getTime());


  const categories = await getUniqueCategories();

  const allTags = new Set<string>();
  results.forEach(p => {
    if (p.tags) p.tags.split(',').forEach(t => allTags.add(t.trim()));
  });
  const availableTags = Array.from(allTags).sort();

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Search Results for &quot;{q}&quot;</h1>
      
      <div style={{ display: 'flex', gap: '2rem', marginTop: '2rem' }}>
        <CategorySidebar categories={categories} availableTags={availableTags} />
        <div style={{ flex: 1 }}>
      
      {results.length === 0 ? (
        <p className={styles.noResults}>No products found matching your search. Try different keywords.</p>
      ) : (
        <div className={styles.grid}>
          {results.map(product => (
            <ProductCard key={product.id} product={product as any} />
          ))}
        </div>
      )}
        </div>
      </div>
    </main>
  );
}
