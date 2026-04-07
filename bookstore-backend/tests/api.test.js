const request = require('supertest');
const app = require('../src/server');

// ── Auth Tests ────────────────────────────────────────────
describe('Auth Endpoints', () => {
  const testUser = {
    name: 'Test User',
    email: `test_${Date.now()}@example.com`,
    password: 'password123',
  };
  let token;

  it('POST /api/register - registers a new user', async () => {
    const res = await request(app).post('/api/register').send(testUser);
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user.email).toBe(testUser.email);
    token = res.body.token;
  });

  it('POST /api/register - rejects duplicate email', async () => {
    const res = await request(app).post('/api/register').send(testUser);
    expect(res.statusCode).toBe(409);
  });

  it('POST /api/login - logs in with valid credentials', async () => {
    const res = await request(app).post('/api/login').send({ email: testUser.email, password: testUser.password });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('token');
  });

  it('POST /api/login - rejects wrong password', async () => {
    const res = await request(app).post('/api/login').send({ email: testUser.email, password: 'wrongpass' });
    expect(res.statusCode).toBe(401);
  });

  it('GET /api/me - returns current user with valid token', async () => {
    const res = await request(app).get('/api/me').set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.email).toBe(testUser.email);
  });

  it('GET /api/me - rejects request without token', async () => {
    const res = await request(app).get('/api/me');
    expect(res.statusCode).toBe(401);
  });
});

// ── Books Tests ───────────────────────────────────────────
describe('Books Endpoints', () => {
  it('GET /api/books - returns paginated books', async () => {
    const res = await request(app).get('/api/books');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('books');
    expect(Array.isArray(res.body.books)).toBe(true);
  });

  it('GET /api/books - supports search query', async () => {
    const res = await request(app).get('/api/books?search=fiction');
    expect(res.statusCode).toBe(200);
  });

  it('GET /api/books/featured - returns featured books', async () => {
    const res = await request(app).get('/api/books/featured');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('GET /api/books/:id - returns 404 for invalid id', async () => {
    const res = await request(app).get('/api/books/000000000000000000000000');
    expect(res.statusCode).toBe(404);
  });

  it('POST /api/books - rejects non-admin', async () => {
    const res = await request(app).post('/api/books').send({ title: 'Test', author: 'Author', price: 10, stock: 5 });
    expect(res.statusCode).toBe(401);
  });
});

// ── Health Check ──────────────────────────────────────────
describe('Health Check', () => {
  it('GET /health - returns ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});
