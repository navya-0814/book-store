require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const User = require('../src/models/User');
const Book = require('../src/models/Book');
const Order = require('../src/models/Order');

const users = [
  { name: 'Admin User', email: 'admin@folio.com', password: 'admin123', role: 'admin' },
  { name: 'Jane Reader', email: 'jane@example.com', password: 'password123', role: 'customer' },
];

const books = [
  { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', price: 12.99, stock: 25, genre: 'Fiction', featured: true, description: 'A story of the fabulously wealthy Jay Gatsby and his love for the beautiful Daisy Buchanan.', isbn: '9780743273565', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg' },
  { title: 'To Kill a Mockingbird', author: 'Harper Lee', price: 14.99, stock: 18, genre: 'Fiction', featured: true, description: 'The unforgettable novel of a childhood in a sleepy Southern town and the crisis of conscience that rocked it.', isbn: '9780061935466', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780061935466-L.jpg' },
  { title: 'A Brief History of Time', author: 'Stephen Hawking', price: 16.99, stock: 12, genre: 'Science', featured: true, description: 'A landmark volume in science writing by one of the great minds of our time.', isbn: '9780553380163', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780553380163-L.jpg' },
  { title: '1984', author: 'George Orwell', price: 11.99, stock: 30, genre: 'Fiction', featured: true, description: 'A startling and haunting novel that creates an imaginary world that is too close to reality.', isbn: '9780451524935', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg' },
  { title: 'Sapiens', author: 'Yuval Noah Harari', price: 18.99, stock: 20, genre: 'History', featured: true, description: 'A brief history of humankind — from the Stone Age to the 21st century.', isbn: '9780062316097', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg' },
  { title: 'The Alchemist', author: 'Paulo Coelho', price: 13.99, stock: 22, genre: 'Fiction', featured: true, description: 'A mystical story about following your dream.', isbn: '9780062315007', imageUrl: 'https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg' },
  { title: 'Atomic Habits', author: 'James Clear', price: 17.99, stock: 15, genre: 'Self-Help', featured: false, description: 'An easy and proven way to build good habits and break bad ones.', isbn: '9780735211292' },
  { title: 'The Lean Startup', author: 'Eric Ries', price: 19.99, stock: 10, genre: 'Technology', featured: false, description: 'How today\'s entrepreneurs use continuous innovation to create radically successful businesses.', isbn: '9780307887894' },
  { title: 'Dune', author: 'Frank Herbert', price: 15.99, stock: 28, genre: 'Fantasy', featured: false, description: 'Set in the distant future amidst a feudal interstellar society, this is the story of Paul Atreides.', isbn: '9780441013593' },
  { title: 'The Psychology of Money', author: 'Morgan Housel', price: 14.49, stock: 16, genre: 'Self-Help', featured: false, description: 'Timeless lessons on wealth, greed, and happiness.', isbn: '9780857197689' },
];

async function seed() {
  await connectDB();
  console.log('🌱 Seeding database…');

  await Promise.all([User.deleteMany(), Book.deleteMany(), Order.deleteMany()]);
  console.log('🗑️  Cleared existing data');

  const createdUsers = await User.create(users);
  console.log(`✅ Created ${createdUsers.length} users`);

  const createdBooks = await Book.create(books);
  console.log(`✅ Created ${createdBooks.length} books`);

  // Sample order
  await Order.create({
    user: createdUsers[1]._id,
    items: [{ book: createdBooks[0]._id, title: createdBooks[0].title, author: createdBooks[0].author, price: createdBooks[0].price, quantity: 2 }],
    shippingAddress: { name: 'Jane Reader', address: '123 Main St', city: 'Mumbai', postalCode: '400001', country: 'India' },
    paymentMethod: 'cod',
    totalPrice: createdBooks[0].price * 2,
    status: 'delivered',
  });
  console.log('✅ Created sample order');

  console.log('\n🎉 Seed complete!');
  console.log('   Admin → admin@folio.com / admin123');
  console.log('   User  → jane@example.com / password123');
  mongoose.disconnect();
}

seed().catch((err) => { console.error(err); process.exit(1); });
