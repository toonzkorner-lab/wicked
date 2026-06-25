import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { getFeaturedProducts } from "@/lib/data";
import styles from "./page.module.css";

export default async function Home() {
  const featuredProducts = await getFeaturedProducts();
  return (
    <main className={styles.main}>
      <Hero />
      
      <section className={styles.featured}>
        <div className={styles.container}>
          <h2 className="brand-font">Featured Products</h2>
          <div className={styles.productGrid}>
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
