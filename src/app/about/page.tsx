import Image from 'next/image';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 2rem 4rem 2rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 className="brand-font" style={{ fontSize: '3.5rem', color: 'var(--red-light)', textShadow: '0 0 20px rgba(244, 67, 54, 0.4)', marginBottom: '1rem' }}>
          ABOUT WICKED SMOKES
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto' }}>
          Your premier destination for high-quality glass, vapes, and smoking accessories.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center' }}>
        <div className="solid-panel" style={{ padding: '2.5rem', borderRadius: '12px' }}>
          <h2 style={{ color: 'var(--green-primary)', marginBottom: '1rem', fontSize: '2rem' }}>Our Story</h2>
          <p style={{ color: '#ccc', lineHeight: '1.8', marginBottom: '1.5rem', fontSize: '1.05rem' }}>
            Founded with a passion for premium smoking experiences, Wicked Smokes has grown to become the top-rated smoke shop in the area. We believe in providing our community with the highest quality products, from handcrafted artisan glass to the latest innovations in vaping technology.
          </p>
          <p style={{ color: '#ccc', lineHeight: '1.8', fontSize: '1.05rem' }}>
            Our team of knowledgeable staff is dedicated to helping you find exactly what you need, whether you're a seasoned connoisseur or just starting out. We strictly curate our inventory to ensure that every product on our shelves meets our rigorous standards for quality and safety.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="solid-panel" style={{ padding: '2rem', borderRadius: '12px', borderLeft: '4px solid var(--red-primary)' }}>
            <h3 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '1.4rem' }}>Premium Selection</h3>
            <p style={{ color: 'var(--text-muted)' }}>We stock only the best brands in the industry, from locally blown glass to top-tier vaporizers and premium THCA flower.</p>
          </div>
          <div className="solid-panel" style={{ padding: '2rem', borderRadius: '12px', borderLeft: '4px solid var(--green-primary)' }}>
            <h3 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '1.4rem' }}>Expert Knowledge</h3>
            <p style={{ color: 'var(--text-muted)' }}>Our staff undergoes continuous training to stay updated on the latest products, trends, and safety information.</p>
          </div>
          <div className="solid-panel" style={{ padding: '2rem', borderRadius: '12px', borderLeft: '4px solid var(--gold-primary)' }}>
            <h3 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '1.4rem' }}>Community First</h3>
            <p style={{ color: 'var(--text-muted)' }}>We're more than just a shop; we're a hub for the community. We pride ourselves on creating a welcoming, inclusive environment.</p>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '4rem', textAlign: 'center', background: 'linear-gradient(45deg, #111, #222)', padding: '4rem 2rem', borderRadius: '16px', border: '1px solid #333' }}>
        <h2 className="brand-font" style={{ fontSize: '2.5rem', color: 'white', marginBottom: '1rem' }}>Ready to elevate your experience?</h2>
        <p style={{ color: '#aaa', marginBottom: '2rem', fontSize: '1.1rem' }}>Browse our massive online inventory today.</p>
        <Link href="/products" style={{ display: 'inline-block', background: 'var(--red-primary)', color: 'white', padding: '1rem 2.5rem', borderRadius: '8px', fontWeight: 'bold', fontSize: '1.1rem', textDecoration: 'none', transition: 'background 0.2s' }}>
          Shop All Products
        </Link>
      </div>
    </main>
  );
}
