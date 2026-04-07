import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBook, selectCurrentBook } from '../redux/slices/booksSlice';
import { addToCart } from '../redux/slices/cartSlice';
import { selectIsAuthenticated } from '../redux/slices/authSlice';
import { reviewService } from '../services/api';
import StarRating from '../components/common/StarRating';
import { toast } from 'react-toastify';
import './BookDetailPage.css';

export default function BookDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const book = useSelector(selectCurrentBook);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const loading = useSelector((s) => s.books.detailLoading);
  const [qty, setQty] = useState(1);
  const [reviews, setReviews] = useState([]);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => { dispatch(fetchBook(id)); loadReviews(); }, [id, dispatch]);

  const loadReviews = async () => {
    try { const res = await reviewService.getByBook(id); setReviews(res.data); } catch {}
  };

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) dispatch(addToCart(book));
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) { navigate('/login'); return; }
    setSubmittingReview(true);
    try {
      await reviewService.create(id, reviewForm);
      toast.success('Review submitted!');
      setReviewForm({ rating: 5, comment: '' });
      loadReviews();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review');
    } finally { setSubmittingReview(false); }
  };

  if (loading) return <div className="page-loading"><div className="spinner" /></div>;
  if (!book) return <div className="container" style={{ padding: '60px 0', textAlign:'center' }}><p>Book not found.</p></div>;

  return (
    <div className="book-detail">
      <div className="container">
        <button className="btn btn-ghost btn-sm" onClick={() => navigate(-1)} style={{ marginBottom: 'var(--space-lg)' }}>
          ← Back
        </button>

        <div className="book-detail__grid">
          {/* Cover */}
          <div className="book-detail__cover">
            {book.imageUrl
              ? <img src={book.imageUrl} alt={book.title} />
              : <div className="book-detail__cover-placeholder">{book.title.charAt(0)}</div>
            }
          </div>

          {/* Info */}
          <div className="book-detail__info">
            <span className="badge badge-amber">{book.genre}</span>
            <h1 className="book-detail__title">{book.title}</h1>
            <p className="book-detail__author">by <strong>{book.author}</strong></p>
            {book.avgRating > 0 && (
              <div className="book-detail__rating">
                <StarRating rating={book.avgRating} size="lg" />
                <span>{book.avgRating.toFixed(1)} · {book.reviewCount} reviews</span>
              </div>
            )}
            <p className="book-detail__price">${book.price.toFixed(2)}</p>
            {book.description && <p className="book-detail__description">{book.description}</p>}

            <div className="book-detail__meta">
              {book.isbn && <div><span>ISBN</span><span>{book.isbn}</span></div>}
              <div><span>Stock</span><span>{book.stock > 0 ? `${book.stock} available` : 'Out of stock'}</span></div>
            </div>

            {book.stock > 0 && (
              <div className="book-detail__actions">
                <div className="qty-control">
                  <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                  <span>{qty}</span>
                  <button onClick={() => setQty(Math.min(book.stock, qty + 1))}>+</button>
                </div>
                <button className="btn btn-primary btn-lg" onClick={handleAddToCart}>
                  Add to Cart
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Reviews */}
        <div className="book-detail__reviews">
          <h2>Reviews</h2>

          {/* Review form */}
          <div className="review-form card" style={{ padding: 'var(--space-lg)' }}>
            <h3>{isAuthenticated ? 'Write a Review' : 'Sign in to leave a review'}</h3>
            {isAuthenticated && (
              <form onSubmit={handleReviewSubmit} className="review-form__fields">
                <div>
                  <label className="form-label">Your Rating</label>
                  <StarRating rating={reviewForm.rating} interactive onChange={(r) => setReviewForm({ ...reviewForm, rating: r })} size="lg" />
                </div>
                <div className="form-group">
                  <label className="form-label">Comment</label>
                  <textarea className="form-textarea" rows={4} value={reviewForm.comment} onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })} placeholder="Share your thoughts…" />
                </div>
                <button className="btn btn-primary" type="submit" disabled={submittingReview}>
                  {submittingReview ? 'Submitting…' : 'Submit Review'}
                </button>
              </form>
            )}
          </div>

          {/* Reviews list */}
          {reviews.length === 0
            ? <p className="text-muted" style={{ textAlign: 'center', padding: 'var(--space-xl)' }}>No reviews yet. Be the first!</p>
            : reviews.map((r) => (
              <div key={r._id} className="review-item card" style={{ padding: 'var(--space-lg)' }}>
                <div className="review-item__header">
                  <strong>{r.user?.name || 'Anonymous'}</strong>
                  <StarRating rating={r.rating} size="sm" />
                  <span className="text-muted" style={{ fontSize: '0.8rem' }}>{new Date(r.createdAt).toLocaleDateString()}</span>
                </div>
                {r.comment && <p className="review-item__comment">{r.comment}</p>}
              </div>
            ))
          }
        </div>
      </div>
    </div>
  );
}
