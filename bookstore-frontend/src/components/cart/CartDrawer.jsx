import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { closeCart } from '../../redux/slices/uiSlice';
import { removeFromCart, updateQuantity, selectCartItems, selectCartTotal } from '../../redux/slices/cartSlice';
import { selectIsAuthenticated } from '../../redux/slices/authSlice';
import './CartDrawer.css';

export default function CartDrawer() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isOpen = useSelector((s) => s.ui.cartOpen);
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const isAuthenticated = useSelector(selectIsAuthenticated);

  const handleCheckout = () => {
    dispatch(closeCart());
    navigate(isAuthenticated ? '/checkout' : '/login?redirect=checkout');
  };

  return (
    <>
      {/* Backdrop */}
      <div className={`cart-backdrop ${isOpen ? 'open' : ''}`} onClick={() => dispatch(closeCart())} />

      {/* Drawer */}
      <aside className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        <div className="cart-drawer__header">
          <h2 className="cart-drawer__title">Your Cart</h2>
          <button className="cart-drawer__close" onClick={() => dispatch(closeCart())} aria-label="Close cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="cart-drawer__body">
          {items.length === 0 ? (
            <div className="cart-drawer__empty">
              <span className="cart-drawer__empty-icon">🛍️</span>
              <p>Your cart is empty</p>
              <Link to="/books" className="btn btn-primary btn-sm" onClick={() => dispatch(closeCart())}>
                Browse Books
              </Link>
            </div>
          ) : (
            <ul className="cart-drawer__items">
              {items.map((item) => (
                <li key={item._id} className="cart-item">
                  <div className="cart-item__image">
                    {item.imageUrl
                      ? <img src={item.imageUrl} alt={item.title} />
                      : <div className="cart-item__image-placeholder">📖</div>
                    }
                  </div>
                  <div className="cart-item__info">
                    <p className="cart-item__title">{item.title}</p>
                    <p className="cart-item__author">{item.author}</p>
                    <p className="cart-item__price">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  <div className="cart-item__controls">
                    <div className="qty-control">
                      <button onClick={() => dispatch(updateQuantity({ id: item._id, quantity: item.quantity - 1 }))}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => dispatch(updateQuantity({ id: item._id, quantity: item.quantity + 1 }))}>+</button>
                    </div>
                    <button
                      className="cart-item__remove"
                      onClick={() => dispatch(removeFromCart(item._id))}
                      aria-label="Remove"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6"/>
                        <path d="M19 6l-1 14H6L5 6"/>
                        <path d="M10 11v6M14 11v6"/>
                        <path d="M9 6V4h6v2"/>
                      </svg>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-drawer__total">
              <span>Subtotal</span>
              <span className="cart-drawer__total-amount">${total.toFixed(2)}</span>
            </div>
            <p className="cart-drawer__note">Shipping calculated at checkout</p>
            <button className="btn btn-primary" style={{ width: '100%' }} onClick={handleCheckout}>
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
