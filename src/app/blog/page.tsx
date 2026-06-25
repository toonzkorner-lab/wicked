import { getBlogPosts } from '@/actions/blog';
import Link from 'next/link';

export default async function BlogIndexPage() {
  const posts = await getBlogPosts(true);

  return (
    <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '4rem 2rem', minHeight: '80vh' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 className="brand-font" style={{ fontSize: '3.5rem', color: 'var(--red-light)', textShadow: '0 0 20px rgba(244,67,54,0.4)', marginBottom: '1rem' }}>
          The Wicked Blog
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          Dive into our knowledge base. Expert tips, glass care guides, strain reviews, and the latest news in the culture.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
        {posts.map(post => (
          <Link href={`/blog/${post.slug}`} key={post.id} style={{ textDecoration: 'none' }}>
            <article className="solid-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden', transition: 'transform 0.2s', padding: 0 }}>
              {post.image && (
                <div style={{ width: '100%', height: '200px', backgroundImage: `url(${post.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
              )}
              <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h2 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '1.4rem' }}>{post.title}</h2>
                <p style={{ color: 'var(--gold-primary)', fontSize: '0.85rem', marginBottom: '1rem', fontWeight: 'bold' }}>
                  {new Date(post.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
                <p style={{ color: '#aaa', fontSize: '0.95rem', lineHeight: '1.5', marginBottom: '1.5rem', flex: 1 }}>
                  {post.content.slice(0, 150)}...
                </p>
                <div style={{ color: 'var(--red-primary)', fontWeight: 'bold', fontSize: '0.9rem' }}>
                  Read More →
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>

      {posts.length === 0 && (
        <div style={{ textAlign: 'center', padding: '4rem', color: '#888' }}>
          <h2>No articles published yet.</h2>
          <p>Check back soon for some wicked knowledge!</p>
        </div>
      )}
    </main>
  );
}
