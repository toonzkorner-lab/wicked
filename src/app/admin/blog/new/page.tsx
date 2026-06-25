'use client';

import { useState } from 'react';
import { createBlogPost } from '@/actions/blog';
import { useRouter } from 'next/navigation';

export default function NewBlogPostPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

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

    const result = await createBlogPost({
      title,
      slug,
      content,
      image,
      published
    });

    if (result.success) {
      router.push('/admin/blog');
    } else {
      setError(result.error || 'Failed to create post');
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '800px' }}>
      <h1 style={{ color: 'white', marginBottom: '2rem' }}>Write New Post</h1>
      
      <form onSubmit={handleSubmit} className="solid-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {error && <div style={{ background: 'rgba(244,67,54,0.1)', color: 'var(--red-primary)', padding: '1rem', border: '1px solid', borderRadius: '4px' }}>{error}</div>}
        
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: '#ccc' }}>Title</label>
          <input type="text" name="title" required style={{ width: '100%', padding: '0.8rem', background: '#111', border: '1px solid #333', color: 'white', borderRadius: '4px' }} />
        </div>
        
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: '#ccc' }}>Slug (URL path)</label>
          <input type="text" name="slug" required style={{ width: '100%', padding: '0.8rem', background: '#111', border: '1px solid #333', color: 'white', borderRadius: '4px' }} placeholder="e.g. how-to-clean-glass-rig" />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: '#ccc' }}>Featured Image URL</label>
          <input type="text" name="image" style={{ width: '100%', padding: '0.8rem', background: '#111', border: '1px solid #333', color: 'white', borderRadius: '4px' }} placeholder="/blog-images/glass.jpg" />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: '#ccc' }}>Content (Markdown Supported)</label>
          <textarea name="content" required rows={15} style={{ width: '100%', padding: '0.8rem', background: '#111', border: '1px solid #333', color: 'white', borderRadius: '4px', fontFamily: 'monospace' }} placeholder="Write your post here..."></textarea>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <input type="checkbox" name="published" id="published" defaultChecked style={{ width: '20px', height: '20px' }} />
          <label htmlFor="published" style={{ color: 'white', cursor: 'pointer' }}>Publish immediately</label>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <button type="submit" disabled={isSubmitting} style={{ background: 'var(--red-primary)', color: 'white', padding: '1rem 2rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
            {isSubmitting ? 'Saving...' : 'Save Post'}
          </button>
          <button type="button" onClick={() => router.push('/admin/blog')} style={{ background: 'transparent', color: 'white', padding: '1rem 2rem', border: '1px solid #555', borderRadius: '4px', cursor: 'pointer' }}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
