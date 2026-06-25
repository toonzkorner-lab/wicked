import Link from 'next/link';

export default function ContactPage() {
  return (
    <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 2rem 4rem 2rem', minHeight: '100vh' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 className="brand-font" style={{ fontSize: '3.5rem', color: 'var(--green-light)', textShadow: '0 0 20px rgba(76, 175, 80, 0.4)', marginBottom: '1rem' }}>
          CONTACT US
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto' }}>
          We have multiple locations across San Antonio to serve you better. Stop by and check out our premium selection!
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        
        {/* Location 1 */}
        <div className="solid-panel" style={{ padding: '2rem', borderRadius: '12px', borderTop: '4px solid var(--red-primary)' }}>
          <h2 style={{ color: 'white', marginBottom: '1rem', fontSize: '1.5rem' }}>Nacogdoches Location</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: '#ccc' }}>
            <div>
              <strong style={{ color: 'var(--green-primary)' }}>Address:</strong><br />
              3203 Nacogdoches Road, Suite 600<br />
              San Antonio, TX 78217
            </div>
            <div>
              <strong style={{ color: 'var(--green-primary)' }}>Phone:</strong><br />
              <a href="tel:2102339089" style={{ color: 'inherit', textDecoration: 'underline' }}>(210) 233-9089</a>
            </div>
            <div>
              <strong style={{ color: 'var(--green-primary)' }}>Hours:</strong><br />
              Mon-Sat: 10:00 AM - 9:00 PM<br />
              Sun: 11:00 AM - 9:00 PM
            </div>
          </div>
        </div>

        {/* Location 2 */}
        <div className="solid-panel" style={{ padding: '2rem', borderRadius: '12px', borderTop: '4px solid var(--red-primary)' }}>
          <h2 style={{ color: 'white', marginBottom: '1rem', fontSize: '1.5rem' }}>Perrin Beitel Location</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: '#ccc' }}>
            <div>
              <strong style={{ color: 'var(--green-primary)' }}>Address:</strong><br />
              8345 Perrin Beitel<br />
              San Antonio, TX 78218
            </div>
            <div>
              <strong style={{ color: 'var(--green-primary)' }}>Phone:</strong><br />
              <a href="tel:2102570925" style={{ color: 'inherit', textDecoration: 'underline' }}>(210) 257-0925</a>
            </div>
            <div>
              <strong style={{ color: 'var(--green-primary)' }}>Hours:</strong><br />
              Mon-Sat: 10:00 AM - 9:00 PM<br />
              Sun: 11:00 AM - 9:00 PM
            </div>
          </div>
        </div>

        {/* Location 3 */}
        <div className="solid-panel" style={{ padding: '2rem', borderRadius: '12px', borderTop: '4px solid var(--red-primary)' }}>
          <h2 style={{ color: 'white', marginBottom: '1rem', fontSize: '1.5rem' }}>Eisenhauer Location</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: '#ccc' }}>
            <div>
              <strong style={{ color: 'var(--green-primary)' }}>Address:</strong><br />
              3935 Eisenhauer Road, Suite B<br />
              San Antonio, TX 78218
            </div>
            <div>
              <strong style={{ color: 'var(--green-primary)' }}>Phone:</strong><br />
              Call nearest location for details
            </div>
            <div>
              <strong style={{ color: 'var(--green-primary)' }}>Hours:</strong><br />
              Mon-Sat: 10:00 AM - 9:00 PM<br />
              Sun: 11:00 AM - 9:00 PM
            </div>
          </div>
        </div>

      </div>

      <div style={{ marginTop: '4rem', textAlign: 'center', background: 'linear-gradient(45deg, #1a1a1a, #0a0a0a)', padding: '3rem 2rem', borderRadius: '12px', border: '1px solid #333' }}>
        <h2 className="brand-font" style={{ fontSize: '2rem', color: 'white', marginBottom: '1rem' }}>Have a question?</h2>
        <p style={{ color: '#aaa', marginBottom: '2rem' }}>Our knowledgeable staff is ready to help you find the perfect product.</p>
        <Link href="/products" style={{ display: 'inline-block', background: 'var(--green-dark)', color: 'white', padding: '1rem 2rem', borderRadius: '8px', fontWeight: 'bold', textDecoration: 'none', transition: 'background 0.2s' }}>
          Browse Inventory Online
        </Link>
      </div>
    </main>
  );
}
