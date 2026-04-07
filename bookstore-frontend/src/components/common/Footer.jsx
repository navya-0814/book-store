import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">📚 Folio</span>
          <p>Your curated corner for great reads.</p>
        </div>
        <div className="footer__links">
          <h4>Shop</h4>
          <Link to="/books">Browse Books</Link>
          <Link to="/books?genre=Fiction">Fiction</Link>
          <Link to="/books?genre=Non-Fiction">Non-Fiction</Link>
        </div>
        <div className="footer__links">
          <h4>Account</h4>
          <Link to="/login">Sign In</Link>
          <Link to="/register">Register</Link>
          <Link to="/orders">My Orders</Link>
        </div>
      </div>
      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} Folio Bookstore. All rights reserved.</p>
      </div>
    </footer>
  );
}
