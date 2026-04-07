# 📚 Folio – Bookstore Management System

A full-stack MERN bookstore app with JWT auth, book CRUD, cart, orders, reviews, Stripe payments, and an admin dashboard.

---

## Project Structure

```
folio/
├── bookstore/          # React Frontend
└── bookstore-backend/  # Node.js + Express Backend
```

---

## Quick Start

### Prerequisites
- Node.js >= 18
- MongoDB (local or Atlas)

---

### 1. Backend Setup

```bash
cd bookstore-backend
npm install

# Copy and fill in env
cp .env.example .env

# Seed the database with sample data
node scripts/seed.js

# Start dev server
npm run dev
```

Backend runs on **http://localhost:5000**

**Test accounts after seeding:**
| Role  | Email                  | Password    |
|-------|------------------------|-------------|
| Admin | admin@folio.com        | admin123    |
| User  | jane@example.com       | password123 |

---

### 2. Frontend Setup

```bash
cd bookstore
npm install

# Copy and fill in env
cp .env.example .env

npm start
```

Frontend runs on **http://localhost:3000**

---

## API Endpoints

### Auth
| Method | Endpoint        | Access  | Description       |
|--------|-----------------|---------|-------------------|
| POST   | /api/register   | Public  | Register new user |
| POST   | /api/login      | Public  | Login             |
| GET    | /api/me         | Auth    | Get profile       |

### Books
| Method | Endpoint                        | Access  | Description         |
|--------|---------------------------------|---------|---------------------|
| GET    | /api/books                      | Public  | List + search books |
| GET    | /api/books/featured             | Public  | Featured books      |
| GET    | /api/books/genres               | Public  | All genres          |
| GET    | /api/books/:id                  | Public  | Book detail         |
| POST   | /api/books                      | Admin   | Create book         |
| PUT    | /api/books/:id                  | Admin   | Update book         |
| DELETE | /api/books/:id                  | Admin   | Delete book         |
| GET    | /api/books/:id/reviews          | Public  | Get reviews         |
| POST   | /api/books/:id/reviews          | Auth    | Add review          |
| DELETE | /api/books/:id/reviews/:rid     | Auth    | Delete review       |

### Orders
| Method | Endpoint                   | Access  | Description         |
|--------|----------------------------|---------|---------------------|
| POST   | /api/orders                | Auth    | Place order         |
| GET    | /api/orders/my             | Auth    | My orders           |
| GET    | /api/orders/:id            | Auth    | Order detail        |
| GET    | /api/orders                | Admin   | All orders          |
| PUT    | /api/orders/:id/status     | Admin   | Update status       |

### Admin
| Method | Endpoint                      | Access | Description      |
|--------|-------------------------------|--------|------------------|
| GET    | /api/admin/stats              | Admin  | Dashboard stats  |
| GET    | /api/admin/users              | Admin  | All users        |
| PUT    | /api/admin/users/:id/role     | Admin  | Update user role |

### Payments
| Method | Endpoint                      | Access | Description            |
|--------|-------------------------------|--------|------------------------|
| POST   | /api/payments/create-intent   | Auth   | Create Stripe intent   |

---

## Features

- ✅ JWT Authentication & Role-based access (admin / customer)
- ✅ Book CRUD with search, filter, pagination
- ✅ Shopping cart (persisted in localStorage)
- ✅ Order placement with stock management
- ✅ Book reviews & star ratings
- ✅ Admin dashboard: books, orders, stats
- ✅ Stripe payment integration (ready to configure)
- ✅ Responsive design (mobile-first)
- ✅ Toast notifications & confirmation dialogs
- ✅ Database seed script with sample data
- ✅ Backend Jest tests

---

## Environment Variables

### Backend `.env`
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/folio_bookstore
JWT_SECRET=your_secret_here
JWT_EXPIRES_IN=7d
STRIPE_SECRET_KEY=sk_test_...
CLIENT_URL=http://localhost:3000
NODE_ENV=development
```

### Frontend `.env`
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_STRIPE_KEY=pk_test_...
```

---

## Running Tests

```bash
cd bookstore-backend
npm test
```

---

## Deployment

| Part     | Platform           |
|----------|--------------------|
| Frontend | Vercel             |
| Backend  | Render / Railway   |
| Database | MongoDB Atlas      |

---

## Tech Stack

| Layer    | Tech                                        |
|----------|---------------------------------------------|
| Frontend | React 18, Redux Toolkit, React Router v6    |
| Backend  | Node.js, Express.js                         |
| Database | MongoDB + Mongoose                          |
| Auth     | JWT + bcryptjs                              |
| Payments | Stripe                                      |
| Testing  | Jest + Supertest                            |
