import React from 'react';
import './Pagination.css';

export default function Pagination({ page, pages, onPageChange }) {
  if (pages <= 1) return null;
  const nums = Array.from({ length: pages }, (_, i) => i + 1);
  return (
    <div className="pagination">
      <button className="pagination__btn" onClick={() => onPageChange(page - 1)} disabled={page === 1}>‹</button>
      {nums.map((n) => (
        <button key={n} className={`pagination__btn ${n === page ? 'active' : ''}`} onClick={() => onPageChange(n)}>{n}</button>
      ))}
      <button className="pagination__btn" onClick={() => onPageChange(page + 1)} disabled={page === pages}>›</button>
    </div>
  );
}
