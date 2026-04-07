const Book = require('../models/Book');

// GET /api/books
exports.getBooks = async (req, res, next) => {
  try {
    const { search, genre, author, minPrice, maxPrice, sortField = 'createdAt', sortOrder = 'desc', page = 1, limit = 12 } = req.query;
    const query = {};

    if (search) query.$text = { $search: search };
    if (genre) query.genre = genre;
    if (author) query.author = new RegExp(author, 'i');
    if (minPrice || maxPrice) query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);

    const sort = { [sortField]: sortOrder === 'asc' ? 1 : -1 };
    const skip = (Number(page) - 1) * Number(limit);

    const [books, total] = await Promise.all([
      Book.find(query).sort(sort).skip(skip).limit(Number(limit)).select('-reviews'),
      Book.countDocuments(query),
    ]);

    res.json({ books, page: Number(page), pages: Math.ceil(total / Number(limit)), total });
  } catch (err) { next(err); }
};

// GET /api/books/featured
exports.getFeatured = async (req, res, next) => {
  try {
    const books = await Book.find({ featured: true, stock: { $gt: 0 } }).limit(8).select('-reviews');
    res.json(books);
  } catch (err) { next(err); }
};

// GET /api/books/genres
exports.getGenres = async (req, res, next) => {
  try {
    const genres = await Book.distinct('genre');
    res.json(genres.filter(Boolean));
  } catch (err) { next(err); }
};

// GET /api/books/:id
exports.getBook = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id).populate('reviews.user', 'name');
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json(book);
  } catch (err) { next(err); }
};

// POST /api/books  (admin)
exports.createBook = async (req, res, next) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json(book);
  } catch (err) { next(err); }
};

// PUT /api/books/:id  (admin)
exports.updateBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json(book);
  } catch (err) { next(err); }
};

// DELETE /api/books/:id  (admin)
exports.deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json({ message: 'Book deleted' });
  } catch (err) { next(err); }
};

// POST /api/books/:id/reviews
exports.addReview = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });

    const alreadyReviewed = book.reviews.find((r) => r.user.toString() === req.user._id.toString());
    if (alreadyReviewed) return res.status(400).json({ message: 'You already reviewed this book' });

    book.reviews.push({ user: req.user._id, rating: req.body.rating, comment: req.body.comment });
    book.updateRating();
    await book.save();

    const populatedBook = await Book.findById(book._id).populate('reviews.user', 'name');
    res.status(201).json(populatedBook.reviews);
  } catch (err) { next(err); }
};

// GET /api/books/:id/reviews
exports.getReviews = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id).populate('reviews.user', 'name');
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json(book.reviews);
  } catch (err) { next(err); }
};

// DELETE /api/books/:bookId/reviews/:reviewId
exports.deleteReview = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.bookId);
    if (!book) return res.status(404).json({ message: 'Book not found' });

    const review = book.reviews.id(req.params.reviewId);
    if (!review) return res.status(404).json({ message: 'Review not found' });

    const isOwner = review.user.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';
    if (!isOwner && !isAdmin) return res.status(403).json({ message: 'Not authorised' });

    review.deleteOne();
    book.updateRating();
    await book.save();
    res.json({ message: 'Review deleted' });
  } catch (err) { next(err); }
};
