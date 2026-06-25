import { getProductById, getRelatedProducts, getFrequentlyBoughtTogether } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import styles from './page.module.css';
import AddToCartButton from '@/components/AddToCartButton';
import ProductGallery from '@/components/ProductGallery';
import ProductReviews from '@/components/ProductReviews';
import { Metadata } from 'next';
import ProductCard from '@/components/ProductCard';
import FrequentlyBoughtTogether from '@/components/FrequentlyBoughtTogether';
import TrackRecentlyViewed from '@/components/TrackRecentlyViewed';
import RecentlyViewed from '@/components/RecentlyViewed';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const product = await getProductById(resolvedParams.id);
  
  if (!product) {
    return { title: 'Product Not Found | Wicked Smokes' };
  }

  return {
    title: `${product.name} | Wicked Smokes`,
    description: product.description.substring(0, 160),
    openGraph: {
      title: `${product.name} | Wicked Smokes`,
      description: product.description.substring(0, 160),
      images: [
        {
          url: product.image,
          width: 800,
          height: 600,
          alt: product.name,
        }
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: product.name,
      description: product.description.substring(0, 160),
      images: [product.image],
    }
  };
}

export default async function ProductPage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const resolvedParams = await params;
  const product = await getProductById(resolvedParams.id);

  if (!product) {
    notFound();
  }


  const relatedProducts = await getRelatedProducts(product.id, product.category);
  const fbtProducts = await getFrequentlyBoughtTogether(product.id, product.category);

  return (
    <main className={styles.main}>
      <TrackRecentlyViewed productId={product.id} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: product.name,
            description: product.description,
            image: product.image,
            offers: {
              '@type': 'Offer',
              price: product.price,
              priceCurrency: 'USD',
              availability: product.inventory > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock'
            },
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: product.rating,
              reviewCount: 1
            }
          })
        }}
      />
      <div className={styles.container}>
        <ProductGallery 
          name={product.name} 
          image={product.image} 
          video={product.video} 
          gallery={product.gallery || []} 
        />
        
        <div className={styles.details}>
          <div className={styles.categoryBadge}>{product.category}</div>
          <h1 className="brand-font">{product.name}</h1>
          
          <div className={styles.rating}>
            ★★★★★ <span>({product.rating.toFixed(1)})</span>
          </div>
          
          <p className={styles.description}>{product.description}</p>
          
          <div className={styles.actions}>
            <AddToCartButton product={product as any} />
          </div>
          
          <div className={`${styles.infoPanel} solid-panel`}>
            <h3>Store Availability</h3>
            <p className="text-green">✓ In Stock at Wicked Smokes</p>
            <p className={styles.muted}>Available for in-store pickup or local delivery.</p>
          </div>
        </div>
      </div>

      <ProductReviews productId={product.id} />

      <FrequentlyBoughtTogether mainProduct={product as any} relatedProducts={fbtProducts as any} />



      {relatedProducts.length > 0 && (
        <div className={styles.relatedSection}>
          <h2 className={styles.relatedTitle}>You May Also Like</h2>
          <div className={styles.relatedGrid}>
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

      <RecentlyViewed />
    </main>
  );
}
