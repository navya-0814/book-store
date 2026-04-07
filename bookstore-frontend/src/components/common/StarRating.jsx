import React from 'react';

export default function StarRating({ rating = 0, max = 5, size = 'md', interactive = false, onChange }) {
  const sizes = { sm: '0.85rem', md: '1.1rem', lg: '1.4rem' };

  return (
    <div className="stars" style={{ fontSize: sizes[size] }} aria-label={`${rating} out of ${max} stars`}>
      {Array.from({ length: max }, (_, i) => {
        const filled = i < Math.round(rating);
        return (
          <span
            key={i}
            className={`star ${filled ? 'filled' : ''}`}
            style={{ cursor: interactive ? 'pointer' : 'default' }}
            onClick={() => interactive && onChange?.(i + 1)}
            role={interactive ? 'button' : undefined}
          >
            ★
          </span>
        );
      })}
    </div>
  );
}
