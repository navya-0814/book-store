import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { selectCartItems, selectCartTotal } from '../redux/slices/cartSlice';
import { placeOrder, selectOrderPlacing } from '../redux/slices/ordersSlice';
import './CheckoutPage.css';

export default function CheckoutPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const placing = useSelector(selectOrderPlacing);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const { register, handleSubmit, formState: { errors } } = useForm();

  if (items.length === 0) {
    navigate('/books');
    return null;
  }

  const onSubmit = async (data) => {
    const orderData = {
      shippingAddress: data,
      paymentMethod,
      items: items.map((i) => ({ book: i._id, quantity: i.quantity, price: i.price })),
    };
    const res = await dispatch(placeOrder(orderData));
    if (res.payload?._id) navigate(`/orders/${res.payload._id}`);
  };

  return (
    <div className="checkout-page">
      <div className="container">
        <h1 className="checkout-page__title">Checkout</h1>
        <div className="checkout-grid">
          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="checkout-form">
            <div className="checkout-section card">
              <h2>Shipping Address</h2>
              <div className="checkout-form__fields">
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input className="form-input" {...register('name', { required: 'Required' })} />
                  {errors.name && <span className="form-error">{errors.name.message}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Address Line 1</label>
                  <input className="form-input" {...register('address', { required: 'Required' })} />
                  {errors.address && <span className="form-error">{errors.address.message}</span>}
                </div>
                <div className="checkout-form__row">
                  <div className="form-group">
                    <label className="form-label">City</label>
                    <input className="form-input" {...register('city', { required: 'Required' })} />
                    {errors.city && <span className="form-error">{errors.city.message}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">PIN Code</label>
                    <input className="form-input" {...register('postalCode', { required: 'Required' })} />
                    {errors.postalCode && <span className="form-error">{errors.postalCode.message}</span>}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Country</label>
                  <input className="form-input" {...register('country', { required: 'Required' })} defaultValue="India" />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input className="form-input" type="tel" {...register('phone')} />
                </div>
              </div>
            </div>

            <div className="checkout-section card">
              <h2>Payment Method</h2>
              <div className="payment-options">
                {['cod', 'stripe'].map((method) => (
                  <label key={method} className={`payment-option ${paymentMethod === method ? 'selected' : ''}`}>
                    <input type="radio" value={method} checked={paymentMethod === method} onChange={(e) => setPaymentMethod(e.target.value)} />
                    <span className="payment-option__icon">{method === 'cod' ? '💵' : '💳'}</span>
                    <div>
                      <strong>{method === 'cod' ? 'Cash on Delivery' : 'Credit / Debit Card'}</strong>
                      <p>{method === 'cod' ? 'Pay when your order arrives' : 'Secure payment via Stripe'}</p>
                    </div>
                  </label>
                ))}
              </div>
              {paymentMethod === 'stripe' && (
                <div className="stripe-notice">
                  <p>💳 Stripe integration ready — add your publishable key in <code>.env</code> as <code>REACT_APP_STRIPE_KEY</code></p>
                </div>
              )}
            </div>

            <button className="btn btn-primary btn-lg" style={{ width: '100%' }} type="submit" disabled={placing}>
              {placing ? 'Placing Order…' : `Place Order · $${total.toFixed(2)}`}
            </button>
          </form>

          {/* Order Summary */}
          <div className="checkout-summary card">
            <h2>Order Summary</h2>
            <ul className="checkout-summary__items">
              {items.map((item) => (
                <li key={item._id} className="checkout-summary__item">
                  <span className="checkout-summary__item-title">{item.title} × {item.quantity}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <hr className="divider" />
            <div className="checkout-summary__row"><span>Subtotal</span><span>${total.toFixed(2)}</span></div>
            <div className="checkout-summary__row"><span>Shipping</span><span>Free</span></div>
            <hr className="divider" />
            <div className="checkout-summary__row checkout-summary__total">
              <span>Total</span><span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
