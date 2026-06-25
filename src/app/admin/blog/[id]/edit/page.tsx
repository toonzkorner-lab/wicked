'use client';

import { useState, useEffect } from 'react';
import { getBlogPostById, updateBlogPost, deleteBlogPost } from '@/actions/blog';
import { useRouter } from 'next/navigation';
import { use } from 'react';

export default function EditBlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  
  const [post, setPost] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getBlogPostById(id).then(data => {
      if (data) setPost(data);
      else setError('Post not found');
    });
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    const formData = new FormData(e.target as HTMLFormElement);
    const title = formData.get('title') as string;
    const slug = formData.get('slug') as string;
    const content = formData.get('content') as string;
    const image = formData.get('image') as string;
    const published = formData.get('published') === 'on';

    const result = await updateBlogPost(id, {
      title,
      slug,
      content,
      image,
      published
    });

    if (result.success) {
      router.push('/admin/blog');
    } else {
      setError(result.error || 'Failed to update post');
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this post?')) return;
    setIsSubmitting(true);
    const result = await deleteBlogPost(id);
    if (result.success) {
      router.push('/admin/blog');
    } else {
      setError(result.error || 'Failed to delete post');
      setIsSubmitting(false);
    }
  };

  if (!post && !error) return <div style={{ padding: '2rem', color: 'white' }}>Loading...</div>;

  return (
    <div style={{ padding: '2rem', maxWidth: '800px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ color: 'white' }}>Edit Post</h1>
        <button onClick={handleDelete} disabled={isSubmitting} style={{ background: 'transparent', color: 'var(--red-primary)', border: '1px solid var(--red-primary)', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}>
          Delete Post
        </button>
      </div>
      
      {error && <div style={{ background: 'rgba(244,67,54,0.1)', color: 'var(--red-primary)', padding: '1rem', border: '1px solid', borderRadius: '4px', marginBottom: '1.5rem' }}>{error}</div>}

      {post && (
        <form onSubmit={handleSubmit} className="solid-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#ccc' }}>Title</label>
            <input type="text" name="title" defaultValue={post.title} required style={{ width: '100%', padding: '0.8rem', background: '#111', border: '1px solid #333', color: 'white', borderRadius: '4px' }} />
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#ccc' }}>Slug (URL path)</label>
            <input type="text" name="slug" defaultValue={post.slug} required style={{ width: '100%', padding: '0.8rem', background: '#111', border: '1px solid #333', color: 'white', borderRadius: '4px' }} />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#ccc' }}>Featured Image URL</label>
            <input type="text" name="image" defaultValue={post.image || ''} style={{ width: '100%', padding: '0.8rem', background: '#111', border: '1px solid #333', color: 'white', borderRadius: '4px' }} />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#ccc' }}>Content (Markdown Supported)</label>
            <textarea name="content" defaultValue={post.content} required rows={15} style={{ width: '100%', padding: '0.8rem', background: '#111', border: '1px solid #333', color: 'white', borderRadius: '4px', fontFamily: 'monospace' }}></textarea>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input type="checkbox" name="published" id="published" defaultChecked={post.published} style={{ width: '20px', height: '20px' }} />
            <label htmlFor="published" style={{ color: 'white', cursor: 'pointer' }}>Publish immediately</label>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button type="submit" disabled={isSubmitting} style={{ background: 'var(--red-primary)', color: 'white', padding: '1rem 2rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
              {isSubmitting ? 'Saving...' : 'Update Post'}
            </button>
            <button type="button" onClick={() => router.push('/admin/blog')} style={{ background: 'transparent', color: 'white', padding: '1rem 2rem', border: '1px solid #555', borderRadius: '4px', cursor: 'pointer' }}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
