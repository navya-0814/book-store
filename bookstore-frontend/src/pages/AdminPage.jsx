import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBooks, deleteBook, createBook, updateBook, selectBooks, selectBooksLoading } from '../redux/slices/booksSlice';
import { fetchOrders, updateOrderStatus, selectOrders } from '../redux/slices/ordersSlice';
import { adminService } from '../services/api';
import { showConfirm } from '../redux/slices/uiSlice';
import { useForm } from 'react-hook-form';
import Pagination from '../components/common/Pagination';
import { toast } from 'react-toastify';
import './AdminPage.css';

const STATUS_OPTIONS = ['pending','processing','shipped','delivered','cancelled'];
const STATUS_COLORS = { pending:'badge-amber', processing:'badge-amber', shipped:'badge-green', delivered:'badge-green', cancelled:'badge-red' };

export default function AdminPage() {
  const dispatch = useDispatch();
  const books = useSelector(selectBooks);
  const orders = useSelector(selectOrders);
  const booksLoading = useSelector(selectBooksLoading);
  const [tab, setTab] = useState('dashboard');
  const [stats, setStats] = useState(null);
  const [bookPage, setBookPage] = useState(1);
  const [orderPage, setOrderPage] = useState(1);
  const [editingBook, setEditingBook] = useState(null);
  const [showBookForm, setShowBookForm] = useState(false);
  const bookPagination = useSelector((s) => s.books.pagination);
  const orderPagination = useSelector((s) => s.orders.pagination);

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

  useEffect(() => {
    if (tab === 'dashboard') adminService.getDashboardStats().then((r) => setStats(r.data)).catch(() => {});
    if (tab === 'books') dispatch(fetchBooks({ page: bookPage, limit: 10 }));
    if (tab === 'orders') dispatch(fetchOrders({ page: orderPage, limit: 10 }));
  }, [tab, bookPage, orderPage, dispatch]);

  const openEditBook = (book) => {
    setEditingBook(book);
    Object.keys(book).forEach((k) => setValue(k, book[k]));
    setShowBookForm(true);
  };

  const openNewBook = () => {
    setEditingBook(null);
    reset();
    setShowBookForm(true);
  };

  const onBookSubmit = async (data) => {
    const payload = { ...data, price: parseFloat(data.price), stock: parseInt(data.stock) };
    if (editingBook) await dispatch(updateBook({ id: editingBook._id, data: payload }));
    else await dispatch(createBook(payload));
    setShowBookForm(false);
    reset();
    dispatch(fetchBooks({ page: bookPage, limit: 10 }));
  };

  const handleDeleteBook = (book) => {
    dispatch(showConfirm({
      title: 'Delete Book',
      message: `Are you sure you want to delete "${book.title}"?`,
      type: 'danger',
      confirmLabel: 'Delete',
      onConfirm: () => dispatch(deleteBook(book._id)),
    }));
  };

  const handleStatusChange = (orderId, status) => {
    dispatch(updateOrderStatus({ id: orderId, status }));
  };

  return (
    <div className="admin-page">
      <div className="container">
        <div className="admin-header">
          <h1>Admin Dashboard</h1>
          <div className="admin-tabs">
            {['dashboard','books','orders'].map((t) => (
              <button key={t} className={`admin-tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Dashboard Stats */}
        {tab === 'dashboard' && (
          <div className="admin-stats">
            {stats ? (
              <>
                <div className="stat-card card"><span className="stat-card__label">Total Books</span><span className="stat-card__value">{stats.totalBooks}</span></div>
                <div className="stat-card card"><span className="stat-card__label">Total Orders</span><span className="stat-card__value">{stats.totalOrders}</span></div>
                <div className="stat-card card"><span className="stat-card__label">Total Users</span><span className="stat-card__value">{stats.totalUsers}</span></div>
                <div className="stat-card card"><span className="stat-card__label">Revenue</span><span className="stat-card__value">${stats.totalRevenue?.toFixed(2)}</span></div>
              </>
            ) : (
              <div className="spinner" style={{ margin: 'var(--space-xl) auto' }} />
            )}
          </div>
        )}

        {/* Books Tab */}
        {tab === 'books' && (
          <div className="admin-section">
            <div className="admin-section__header">
              <h2>Books Management</h2>
              <button className="btn btn-primary" onClick={openNewBook}>+ Add Book</button>
            </div>

            {showBookForm && (
              <form onSubmit={handleSubmit(onBookSubmit)} className="book-form card">
                <h3>{editingBook ? 'Edit Book' : 'New Book'}</h3>
                <div className="book-form__grid">
                  <div className="form-group">
                    <label className="form-label">Title *</label>
                    <input className="form-input" {...register('title', { required: 'Required' })} />
                    {errors.title && <span className="form-error">{errors.title.message}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Author *</label>
                    <input className="form-input" {...register('author', { required: 'Required' })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Price *</label>
                    <input type="number" step="0.01" className="form-input" {...register('price', { required: true })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Stock *</label>
                    <input type="number" className="form-input" {...register('stock', { required: true })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Genre</label>
                    <input className="form-input" {...register('genre')} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">ISBN</label>
                    <input className="form-input" {...register('isbn')} />
                  </div>
                  <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                    <label className="form-label">Image URL</label>
                    <input className="form-input" {...register('imageUrl')} placeholder="https://..." />
                  </div>
                  <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                    <label className="form-label">Description</label>
                    <textarea className="form-textarea" rows={3} {...register('description')} />
                  </div>
                </div>
                <div className="book-form__actions">
                  <button type="button" className="btn btn-outline" onClick={() => setShowBookForm(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">{editingBook ? 'Update Book' : 'Add Book'}</button>
                </div>
              </form>
            )}

            {booksLoading ? <div className="spinner" style={{ margin: '40px auto' }} /> : (
              <div className="admin-table-wrapper">
                <table className="admin-table">
                  <thead>
                    <tr><th>Title</th><th>Author</th><th>Genre</th><th>Price</th><th>Stock</th><th>Actions</th></tr>
                  </thead>
                  <tbody>
                    {books.map((book) => (
                      <tr key={book._id}>
                        <td><strong>{book.title}</strong></td>
                        <td>{book.author}</td>
                        <td><span className="badge badge-muted">{book.genre}</span></td>
                        <td>${book.price?.toFixed(2)}</td>
                        <td><span className={`badge ${book.stock > 5 ? 'badge-green' : book.stock > 0 ? 'badge-amber' : 'badge-red'}`}>{book.stock}</span></td>
                        <td>
                          <div className="admin-table__actions">
                            <button className="btn btn-ghost btn-sm" onClick={() => openEditBook(book)}>Edit</button>
                            <button className="btn btn-danger btn-sm" onClick={() => handleDeleteBook(book)}>Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <Pagination page={bookPage} pages={bookPagination.pages} onPageChange={setBookPage} />
          </div>
        )}

        {/* Orders Tab */}
        {tab === 'orders' && (
          <div className="admin-section">
            <h2>Orders Management</h2>
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr><th>Order ID</th><th>Customer</th><th>Total</th><th>Payment</th><th>Status</th><th>Date</th></tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order._id}>
                      <td><code>#{order._id.slice(-8).toUpperCase()}</code></td>
                      <td>{order.user?.name || '—'}</td>
                      <td><strong>${order.totalPrice?.toFixed(2)}</strong></td>
                      <td><span className="badge badge-muted">{order.paymentMethod}</span></td>
                      <td>
                        <select className="form-select" style={{ padding: '4px 8px', fontSize: '0.82rem' }} value={order.status} onChange={(e) => handleStatusChange(order._id, e.target.value)}>
                          {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </td>
                      <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination page={orderPage} pages={orderPagination.pages} onPageChange={setOrderPage} />
          </div>
        )}
      </div>
    </div>
  );
}
