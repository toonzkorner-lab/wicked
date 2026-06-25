"use client";

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { getReviews, submitReview } from '@/actions/reviews';
import { useToast } from '@/context/ToastContext';
import { FaStar, FaRegStar } from 'react-icons/fa';

export default function ProductReviews({ productId }: { productId: string }) {
  const { user } = useAuth();
  const { showToast } = useToast();
  
  const [reviews, setReviews] = useState<any[]>([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchReviews();
  }, [productId]);

  const fetchReviews = async () => {
    const data = await getReviews(productId);
    setReviews(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      showToast("Please log in to leave a review.", "error");
      return;
    }
    if (comment.trim().length < 10) {
      showToast("Review must be at least 10 characters.", "error");
      return;
    }

    setIsSubmitting(true);
    const res = await submitReview(productId, user.id, rating, comment);
    
    if (res.success) {
      showToast("Thank you for your review!", "success");
      setComment("");
      setShowForm(false);
      fetchReviews();
    } else {
      showToast(res.error || "Failed to submit review.", "error");
    }
    setIsSubmitting(false);
  };

  const renderStars = (count: number) => {
    return Array(5).fill(0).map((_, i) => (
      i < count 
        ? <FaStar key={i} color="var(--gold-primary)" />
        : <FaRegStar key={i} color="var(--panel-border)" />
    ));
  };

  return (
    <div style={{ marginTop: '3rem', padding: '2rem', borderTop: '1px solid var(--panel-border)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ margin: 0 }}>Customer Reviews</h2>
        {user ? (
          <button 
            onClick={() => setShowForm(!showForm)}
            style={{ 
              background: 'transparent', 
              border: '1px solid var(--green-primary)', 
              color: 'var(--green-primary)',
              padding: '0.5rem 1rem',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            {showForm ? 'Cancel' : 'Write a Review'}
          </button>
        ) : (
          <p style={{ color: '#888', fontSize: '0.9rem' }}>Log in to write a review</p>
        )}
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="solid-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <h3 style={{ marginTop: 0, marginBottom: '1rem' }}>Write your review</h3>
          <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem', cursor: 'pointer' }}>
            {Array(5).fill(0).map((_, i) => (
              <span key={i} onClick={() => setRating(i + 1)} style={{ fontSize: '1.5rem' }}>
                {i < rating ? <FaStar color="var(--gold-primary)" /> : <FaRegStar color="var(--panel-border)" />}
              </span>
            ))}
          </div>
          <textarea 
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="What did you think about this product?"
            rows={4}
            style={{ 
              width: '100%', 
              padding: '1rem', 
              background: 'rgba(0,0,0,0.3)', 
              border: '1px solid var(--panel-border)', 
              color: 'white',
              borderRadius: '4px',
              marginBottom: '1rem'
            }}
          />
          <button 
            type="submit" 
            disabled={isSubmitting}
            style={{
              background: 'var(--green-primary)',
              color: 'black',
              border: 'none',
              padding: '0.8rem 1.5rem',
              borderRadius: '4px',
              fontWeight: 'bold',
              cursor: isSubmitting ? 'not-allowed' : 'pointer'
            }}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Review'}
          </button>
        </form>
      )}

      {reviews.length === 0 ? (
        <p style={{ color: '#888', textAlign: 'center', padding: '2rem 0' }}>No reviews yet. Be the first to share your thoughts!</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {reviews.map((r, i) => (
            <div key={i} style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: '2px' }}>{renderStars(r.rating)}</div>
                  <strong style={{ marginLeft: '0.5rem' }}>{r.userName}</strong>
                  {r.verifiedPurchase && (
                    <span style={{ fontSize: '0.75rem', background: 'var(--green-primary)', color: 'black', padding: '2px 6px', borderRadius: '12px', fontWeight: 'bold' }}>
                      Verified Buyer
                    </span>
                  )}
                </div>
                <span style={{ color: '#888', fontSize: '0.85rem' }}>
                  {new Date(r.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', margin: '0.5rem 0 0 0' }}>{r.comment}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
