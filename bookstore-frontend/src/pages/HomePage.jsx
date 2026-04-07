import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchFeatured, selectFeatured } from '../redux/slices/booksSlice';
import BookCard from '../components/books/BookCard';
import './HomePage.css';

const GENRES = ['Fiction','Non-Fiction','Science','History','Biography','Mystery','Fantasy','Romance','Self-Help','Technology'];

export default function HomePage() {
  const dispatch = useDispatch();
  const featured = useSelector(selectFeatured);

  useEffect(() => { dispatch(fetchFeatured()); }, [dispatch]);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero__bg" />
        <div className="container hero__content">
          <span className="hero__tag">New Arrivals Every Week</span>
          <h1 className="hero__title">
            Find your next<br />
            <em>favourite book.</em>
          </h1>
          <p className="hero__subtitle">
            Thousands of titles across every genre — curated for curious minds.
          </p>
          <div className="hero__actions">
            <Link to="/books" className="btn btn-primary btn-lg">Browse Catalogue</Link>
            <Link to="/register" className="btn btn-outline btn-lg">Join Free</Link>
          </div>
        </div>
      </section>

      {/* Genres */}
      <section className="section">
        <div className="container">
          <h2 className="section__title">Browse by Genre</h2>
          <div className="genre-grid">
            {GENRES.map((g) => (
              <Link key={g} to={`/books?genre=${g}`} className="genre-chip">{g}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      {featured.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section__header">
              <h2 className="section__title">Featured Books</h2>
              <Link to="/books" className="section__link">View all →</Link>
            </div>
            <div className="books-grid">
              {featured.map((book) => <BookCard key={book._id} book={book} />)}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="cta-section">
        <div className="container cta-inner">
          <h2>Ready to start reading?</h2>
          <p>Create a free account and get access to exclusive deals and recommendations.</p>
          <Link to="/register" className="btn btn-primary btn-lg">Get Started</Link>
        </div>
      </section>
    </div>
  );
}
