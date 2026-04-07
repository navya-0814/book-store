import React, { useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { loginUser, selectAuth, clearError } from '../redux/slices/authSlice';
import './AuthPages.css';

export function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { loading, isAuthenticated } = useSelector(selectAuth);
  const { register, handleSubmit, formState: { errors } } = useForm();
  const redirect = searchParams.get('redirect') || '/';

  useEffect(() => { if (isAuthenticated) navigate(redirect); }, [isAuthenticated, navigate, redirect]);
  useEffect(() => { return () => dispatch(clearError()); }, [dispatch]);

  const onSubmit = (data) => dispatch(loginUser(data));

  return (
    <div className="auth-page">
      <div className="auth-card card">
        <div className="auth-card__header">
          <Link to="/" className="auth-card__logo">📚 Folio</Link>
          <h1>Welcome back</h1>
          <p>Sign in to your account</p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
          <div className="form-group">
            <label className="form-label">Email</label>
            <input type="email" className="form-input" {...register('email', { required: 'Email is required' })} placeholder="you@example.com" />
            {errors.email && <span className="form-error">{errors.email.message}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" className="form-input" {...register('password', { required: 'Password is required' })} placeholder="••••••••" />
            {errors.password && <span className="form-error">{errors.password.message}</span>}
          </div>
          <button className="btn btn-primary" style={{ width: '100%' }} type="submit" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
        <p className="auth-card__footer">
          Don't have an account? <Link to="/register">Create one</Link>
        </p>
      </div>
    </div>
  );
}

export function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, isAuthenticated } = useSelector(selectAuth);
  const { register, handleSubmit, watch, formState: { errors } } = useForm();

  useEffect(() => { if (isAuthenticated) navigate('/'); }, [isAuthenticated, navigate]);
  useEffect(() => { return () => dispatch(clearError()); }, [dispatch]);

  const onSubmit = (data) => {
    const { confirmPassword, ...rest } = data;
    dispatch(loginUser.pending); // optimistic
    const { registerUser } = require('../redux/slices/authSlice');
    dispatch(require('../redux/slices/authSlice').registerUser(rest));
  };

  return (
    <div className="auth-page">
      <div className="auth-card card">
        <div className="auth-card__header">
          <Link to="/" className="auth-card__logo">📚 Folio</Link>
          <h1>Create account</h1>
          <p>Join Folio and start reading</p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input className="form-input" {...register('name', { required: 'Name is required' })} placeholder="Jane Doe" />
            {errors.name && <span className="form-error">{errors.name.message}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input type="email" className="form-input" {...register('email', { required: 'Email is required' })} placeholder="you@example.com" />
            {errors.email && <span className="form-error">{errors.email.message}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" className="form-input" {...register('password', { required: true, minLength: { value: 6, message: 'Min 6 characters' } })} placeholder="••••••••" />
            {errors.password && <span className="form-error">{errors.password.message}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Confirm Password</label>
            <input type="password" className="form-input" {...register('confirmPassword', { validate: (v) => v === watch('password') || 'Passwords do not match' })} placeholder="••••••••" />
            {errors.confirmPassword && <span className="form-error">{errors.confirmPassword.message}</span>}
          </div>
          <button className="btn btn-primary" style={{ width: '100%' }} type="submit" disabled={loading}>
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </form>
        <p className="auth-card__footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
