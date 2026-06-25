import { getProducts, getUniqueCategories, Product } from '@/lib/data';
import ProductCard from '@/components/ProductCard';
import CategorySidebar from '@/components/CategorySidebar';
import Link from 'next/link';
import styles from './page.module.css';
import { notFound } from 'next/navigation';

import { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const title = resolvedParams.category.charAt(0).toUpperCase() + resolvedParams.category.slice(1);
  
  return {
    title: `${title} | Wicked Smokes`,
    description: `Shop our premium selection of ${resolvedParams.category} products. Find the best deals on ${title} at Wicked Smokes.`,
    openGraph: {
      title: `${title} | Wicked Smokes`,
      description: `Shop our premium selection of ${resolvedParams.category} products.`,
      images: [
        { url: '/logo1.png' }
      ]
    }
  };
}

export default async function CategoryPage({ 
  params,
  searchParams 
}: { 
  params: Promise<{ category: string }>,
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const resolvedParams = await params;
  const resolvedSearch = await searchParams;
  
  const categoryId = resolvedParams.category;
  const currentSub = resolvedSearch.sub as string | undefined;
  const currentSort = resolvedSearch.sort as string | undefined;

  const allProducts = await getProducts();
  let categoryProducts = allProducts.filter(p => p.category === categoryId);

  if (categoryProducts.length === 0) {
    notFound();
  }

  // Apply Subcategory Filter
  if (currentSub) {
    categoryProducts = categoryProducts.filter(p => p.subcategory === currentSub);
  }

  const minPrice = resolvedSearch.minPrice as string | undefined;
  const maxPrice = resolvedSearch.maxPrice as string | undefined;
  const minRating = resolvedSearch.minRating as string | undefined;

  if (minPrice) categoryProducts = categoryProducts.filter(p => p.price >= Number(minPrice));
  if (maxPrice) categoryProducts = categoryProducts.filter(p => p.price <= Number(maxPrice));
  if (minRating) categoryProducts = categoryProducts.filter(p => (p as any).rating >= Number(minRating));

  // Extract available tags for the sidebar BEFORE filtering by tags (so options don't disappear)
  const allTags = new Set<string>();
  categoryProducts.forEach(p => {
    if (p.tags) {
      p.tags.split(',').forEach(t => allTags.add(t.trim()));
    }
  });
  const availableTags = Array.from(allTags).sort();

  // Apply Tags Filter
  const currentTags = resolvedSearch.tags ? (resolvedSearch.tags as string).split(',') : [];
  if (currentTags.length > 0) {
    categoryProducts = categoryProducts.filter(p => {
      if (!p.tags) return false;
      const productTags = p.tags.split(',').map(t => t.trim());
      // Only include products that have ALL selected tags (or ANY, let's do ANY for broader search)
      return currentTags.some(t => productTags.includes(t));
    });
  }

  // Apply Sorting
  if (currentSort === 'price_asc') {
    categoryProducts.sort((a, b) => a.price - b.price);
  } else if (currentSort === 'price_desc') {
    categoryProducts.sort((a, b) => b.price - a.price);
  } else if (currentSort === 'newest') {
    categoryProducts.sort((a, b) => new Date((b as any).createdAt || 0).getTime() - new Date((a as any).createdAt || 0).getTime());
  }

  // Capitalize category name for display
  const allCategories = await getUniqueCategories();
  const currentCategoryObj = allCategories.find(c => c.name === categoryId);
  const subs = currentCategoryObj ? currentCategoryObj.subcategories : [];
  const title = categoryId.charAt(0).toUpperCase() + categoryId.slice(1);

  return (
    <main className={styles.main}>
      <div className={styles.header}>
        <h1 className="brand-font">{title}</h1>
        <p className={styles.count}>{categoryProducts.length} Products</p>
      </div>
      
      <div className={styles.container}>
        <CategorySidebar categories={allCategories} availableTags={availableTags} />
        
        <div className={styles.gridContainer}>
          {categoryProducts.length > 0 ? (
            <div className={styles.grid}>
              {categoryProducts.map((product: Product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className={styles.noResults}>
              <h2>No products found</h2>
              <p>Try adjusting your filters.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
