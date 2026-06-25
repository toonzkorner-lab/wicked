import { getBlogPosts, deleteBlogPost } from '@/actions/blog';
import Link from 'next/link';

export default async function AdminBlogPage() {
  const posts = await getBlogPosts(false);

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ color: 'white' }}>Blog Management</h1>
        <Link href="/admin/blog/new" style={{ background: 'var(--red-primary)', color: 'white', padding: '0.8rem 1.5rem', borderRadius: '4px', textDecoration: 'none', fontWeight: 'bold' }}>
          + New Post
        </Link>
      </div>

      <div className="solid-panel" style={{ padding: '1.5rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', color: 'white' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #333', textAlign: 'left' }}>
              <th style={{ padding: '1rem' }}>Title</th>
              <th style={{ padding: '1rem' }}>Status</th>
              <th style={{ padding: '1rem' }}>Date</th>
              <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map(post => (
              <tr key={post.id} style={{ borderBottom: '1px solid #222' }}>
                <td style={{ padding: '1rem' }}>
                  <strong>{post.title}</strong><br />
                  <small style={{ color: '#888' }}>/blog/{post.slug}</small>
                </td>
                <td style={{ padding: '1rem' }}>
                  {post.published ? (
                    <span style={{ color: 'var(--green-primary)', padding: '0.2rem 0.5rem', background: 'rgba(76,175,80,0.1)', borderRadius: '4px', fontSize: '0.85rem' }}>Published</span>
                  ) : (
                    <span style={{ color: 'var(--gold-primary)', padding: '0.2rem 0.5rem', background: 'rgba(255,215,0,0.1)', borderRadius: '4px', fontSize: '0.85rem' }}>Draft</span>
                  )}
                </td>
                <td style={{ padding: '1rem' }}>{new Date(post.createdAt).toLocaleDateString()}</td>
                <td style={{ padding: '1rem', textAlign: 'right' }}>
                  <Link href={`/admin/blog/${post.id}/edit`} style={{ color: 'var(--blue-light)', marginRight: '1rem', textDecoration: 'none' }}>Edit</Link>
                </td>
              </tr>
            ))}
            {posts.length === 0 && (
              <tr>
                <td colSpan={4} style={{ padding: '2rem', textAlign: 'center', color: '#888' }}>No blog posts found. Create one!</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
