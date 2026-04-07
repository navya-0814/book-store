import React, { useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout, selectIsAuthenticated, selectIsAdmin, selectUser } from '../../redux/slices/authSlice';
import { toggleCart, toggleMobileMenu, closeMobileMenu } from '../../redux/slices/uiSlice';
import { selectCartCount } from '../../redux/slices/cartSlice';
import './Navbar.css';

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isAdmin = useSelector(selectIsAdmin);
  const user = useSelector(selectUser);
  const cartCount = useSelector(selectCartCount);
  const mobileMenuOpen = useSelector((s) => s.ui.mobileMenuOpen);

  // Close mobile menu on route change
  useEffect(() => {
    dispatch(closeMobileMenu());
  }, [navigate, dispatch]);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-icon">📚</span>
          <span className="navbar__logo-text">Folio</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="navbar__nav">
          <NavLink to="/books" className={({ isActive }) => isActive ? 'navbar__link active' : 'navbar__link'}>
            Browse
          </NavLink>
          {isAuthenticated && (
            <NavLink to="/orders" className={({ isActive }) => isActive ? 'navbar__link active' : 'navbar__link'}>
              My Orders
            </NavLink>
          )}
          {isAdmin && (
            <NavLink to="/admin" className={({ isActive }) => isActive ? 'navbar__link navbar__link--admin active' : 'navbar__link navbar__link--admin'}>
              Admin
            </NavLink>
          )}
        </nav>

        {/* Actions */}
        <div className="navbar__actions">
          <button className="navbar__cart-btn" onClick={() => dispatch(toggleCart())} aria-label="Open cart">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            {cartCount > 0 && <span className="navbar__cart-badge">{cartCount}</span>}
          </button>

          {isAuthenticated ? (
            <div className="navbar__user">
              <span className="navbar__user-name">{user?.name?.split(' ')[0]}</span>
              <button className="btn btn-outline btn-sm" onClick={handleLogout}>Sign out</button>
            </div>
          ) : (
            <div className="navbar__auth">
              <Link to="/login" className="btn btn-ghost btn-sm">Sign in</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Join</Link>
            </div>
          )}

          {/* Mobile hamburger */}
          <button
            className={`navbar__hamburger ${mobileMenuOpen ? 'open' : ''}`}
            onClick={() => dispatch(toggleMobileMenu())}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`navbar__mobile ${mobileMenuOpen ? 'open' : ''}`}>
        <NavLink to="/books" onClick={() => dispatch(closeMobileMenu())}>Browse Books</NavLink>
        {isAuthenticated && <NavLink to="/orders" onClick={() => dispatch(closeMobileMenu())}>My Orders</NavLink>}
        {isAdmin && <NavLink to="/admin" onClick={() => dispatch(closeMobileMenu())}>Admin Dashboard</NavLink>}
        <hr />
        {isAuthenticated ? (
          <button onClick={handleLogout} className="btn btn-outline">Sign Out</button>
        ) : (
          <>
            <Link to="/login" onClick={() => dispatch(closeMobileMenu())} className="btn btn-outline">Sign In</Link>
            <Link to="/register" onClick={() => dispatch(closeMobileMenu())} className="btn btn-primary">Join Free</Link>
          </>
        )}
      </div>
    </header>
  );
}
