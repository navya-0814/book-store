import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMyOrders, selectMyOrders, selectOrdersLoading } from '../redux/slices/ordersSlice';
import './OrdersPage.css';

const STATUS_COLORS = { pending:'badge-amber', processing:'badge-amber', shipped:'badge-green', delivered:'badge-green', cancelled:'badge-red' };

export default function OrdersPage() {
  const dispatch = useDispatch();
  const orders = useSelector(selectMyOrders);
  const loading = useSelector(selectOrdersLoading);

  useEffect(() => { dispatch(fetchMyOrders()); }, [dispatch]);

  if (loading) return <div className="page-loading"><div className="spinner" /></div>;

  return (
    <div className="orders-page">
      <div className="container">
        <h1 className="orders-page__title">My Orders</h1>
        {orders.length === 0 ? (
          <div className="orders-page__empty">
            <p>📦 No orders yet.</p>
            <Link to="/books" className="btn btn-primary">Start Shopping</Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <Link to={`/orders/${order._id}`} key={order._id} className="order-row card">
                <div className="order-row__id">
                  <span className="order-row__label">Order</span>
                  <span className="order-row__value">#{order._id.slice(-8).toUpperCase()}</span>
                </div>
                <div>
                  <span className="order-row__label">Date</span>
                  <span className="order-row__value">{new Date(order.createdAt).toLocaleDateString()}</span>
                </div>
                <div>
                  <span className="order-row__label">Items</span>
                  <span className="order-row__value">{order.items?.length || 0}</span>
                </div>
                <div>
                  <span className="order-row__label">Total</span>
                  <span className="order-row__value order-row__total">${order.totalPrice?.toFixed(2)}</span>
                </div>
                <span className={`badge ${STATUS_COLORS[order.status] || 'badge-muted'}`}>{order.status}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
