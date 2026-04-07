import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBooks, setFilters, clearFilters, selectBooks, selectBooksLoading, selectBooksPagination, selectBooksFilters } from '../redux/slices/booksSlice';
import BookCard from '../components/books/BookCard';
import Pagination from '../components/common/Pagination';
import './BooksPage.css';

const GENRES = ['','Fiction','Non-Fiction','Science','History','Biography','Mystery','Fantasy','Romance','Self-Help','Technology'];
const SORT_OPTIONS = [
  { value: 'createdAt_desc', label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'title_asc', label: 'Title A–Z' },
  { value: 'avgRating_desc', label: 'Top Rated' },
];

export default function BooksPage() {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const books = useSelector(selectBooks);
  const loading = useSelector(selectBooksLoading);
  const pagination = useSelector(selectBooksPagination);
  const filters = useSelector(selectBooksFilters);
  const [page, setPage] = useState(1);

  // Sync URL params → filters on mount
  useEffect(() => {
    const genre = searchParams.get('genre') || '';
    const search = searchParams.get('search') || '';
    if (genre || search) dispatch(setFilters({ genre, search }));
  }, []); // eslint-disable-line

  // Fetch on filter/page change
  useEffect(() => {
    const [sortField, sortOrder] = filters.sort.split('_');
    dispatch(fetchBooks({ ...filters, page, limit: 12, sortField, sortOrder }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [filters, page, dispatch]);

  const handleFilter = (key, value) => {
    dispatch(setFilters({ [key]: value }));
    setPage(1);
    const newParams = new URLSearchParams(searchParams);
    value ? newParams.set(key, value) : newParams.delete(key);
    setSearchParams(newParams);
  };

  return (
    <div className="books-page">
      <div className="container">
        <div className="books-page__header">
          <h1 className="books-page__title">Browse Books</h1>
          <p className="books-page__count">
            {loading ? 'Loading…' : `${pagination.total} books found`}
          </p>
        </div>

        {/* Filters Bar */}
        <div className="filters-bar">
          <div className="filters-bar__search">
            <svg className="filters-bar__search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input
              type="text"
              className="form-input filters-bar__search-input"
              placeholder="Search title, author, ISBN…"
              value={filters.search}
              onChange={(e) => handleFilter('search', e.target.value)}
            />
          </div>

          <select className="form-select" value={filters.genre} onChange={(e) => handleFilter('genre', e.target.value)}>
            <option value="">All Genres</option>
            {GENRES.filter(Boolean).map((g) => <option key={g} value={g}>{g}</option>)}
          </select>

          <select className="form-select" value={filters.sort} onChange={(e) => handleFilter('sort', e.target.value)}>
            {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>

          <button className="btn btn-ghost btn-sm" onClick={() => { dispatch(clearFilters()); setPage(1); setSearchParams({}); }}>
            Clear filters
          </button>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="books-page__loading">
            {Array.from({ length: 8 }).map((_, i) => <div key={i} className="book-skeleton" />)}
          </div>
        ) : books.length === 0 ? (
          <div className="books-page__empty">
            <p>📚 No books found. Try adjusting your filters.</p>
            <button className="btn btn-outline" onClick={() => { dispatch(clearFilters()); setPage(1); }}>Clear Filters</button>
          </div>
        ) : (
          <div className="books-grid">
            {books.map((book) => <BookCard key={book._id} book={book} />)}
          </div>
        )}

        <Pagination page={page} pages={pagination.pages} onPageChange={setPage} />
      </div>
    </div>
  );
}
