import { getBlogPostBySlug, getBlogPosts } from '@/actions/blog';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  
  if (!post) return { title: 'Post Not Found | Wicked Smokes' };
  
  return {
    title: `${post.title} | Wicked Blog`,
    description: post.content.slice(0, 160),
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post || !post.published) {
    notFound();
  }

  // Very basic markdown parser for bold, italics, links, and paragraphs
  // In a full production app, use next-mdx-remote or marked
  const formatContent = (text: string) => {
    return text
      .split('\n\n')
      .map((paragraph, index) => {
        let html = paragraph
          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
          .replace(/\*(.*?)\*/g, '<em>$1</em>')
          .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" style="color: var(--gold-primary); text-decoration: underline;">$1</a>');
        return <p key={index} dangerouslySetInnerHTML={{ __html: html }} style={{ marginBottom: '1.5rem', lineHeight: '1.8', color: '#ddd', fontSize: '1.1rem' }} />;
      });
  };

  return (
    <main style={{ maxWidth: '800px', margin: '0 auto', padding: '4rem 2rem', minHeight: '80vh' }}>
      <Link href="/blog" style={{ color: 'var(--red-primary)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', fontWeight: 'bold' }}>
        ← Back to Blog
      </Link>
      
      <article>
        <h1 className="brand-font" style={{ fontSize: '3rem', color: 'white', marginBottom: '1rem', lineHeight: '1.2' }}>
          {post.title}
        </h1>
        
        <div style={{ color: 'var(--gold-primary)', fontWeight: 'bold', marginBottom: '3rem', borderBottom: '1px solid #333', paddingBottom: '1rem' }}>
          Published on {new Date(post.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </div>

        {post.image && (
          <div style={{ width: '100%', height: '400px', backgroundImage: `url(${post.image})`, backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: '8px', marginBottom: '3rem' }} />
        )}

        <div className="blog-content">
          {formatContent(post.content)}
        </div>
      </article>

      <div style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid #333', textAlign: 'center' }}>
        <h3 style={{ color: 'white', marginBottom: '1rem' }}>Share this article</h3>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <button style={{ background: '#1da1f2', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Twitter</button>
          <button style={{ background: '#4267B2', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Facebook</button>
        </div>
      </div>
    </main>
  );
}
