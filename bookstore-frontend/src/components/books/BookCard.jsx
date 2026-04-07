import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../redux/slices/cartSlice';
import StarRating from '../common/StarRating';
import './BookCard.css';

export default function BookCard({ book }) {
  const dispatch = useDispatch();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart(book));
  };

  return (
    <Link to={`/books/${book._id}`} className="book-card">
      <div className="book-card__cover">
        {book.imageUrl
          ? <img src={book.imageUrl} alt={book.title} loading="lazy" />
          : <div className="book-card__cover-placeholder">
              <span>{book.title.charAt(0)}</span>
            </div>
        }
        {book.stock === 0 && <div className="book-card__out-of-stock">Out of Stock</div>}
        {book.stock > 0 && book.stock <= 5 && (
          <div className="book-card__low-stock">Only {book.stock} left</div>
        )}
      </div>

      <div className="book-card__body">
        <p className="book-card__genre">{book.genre}</p>
        <h3 className="book-card__title">{book.title}</h3>
        <p className="book-card__author">by {book.author}</p>

        {book.avgRating > 0 && (
          <div className="book-card__rating">
            <StarRating rating={book.avgRating} size="sm" />
            <span className="book-card__rating-count">({book.reviewCount || 0})</span>
          </div>
        )}

        <div className="book-card__footer">
          <span className="book-card__price">${book.price.toFixed(2)}</span>
          <button
            className="btn btn-primary btn-sm book-card__add-btn"
            onClick={handleAddToCart}
            disabled={book.stock === 0}
          >
            {book.stock === 0 ? 'Sold Out' : '+ Add'}
          </button>
        </div>
      </div>
    </Link>
  );
}
