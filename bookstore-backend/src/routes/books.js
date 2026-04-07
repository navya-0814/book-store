const express = require('express');
const router = express.Router();
const {
  getBooks, getFeatured, getGenres, getBook,
  createBook, updateBook, deleteBook,
  addReview, getReviews, deleteReview,
} = require('../controllers/bookController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/featured', getFeatured);
router.get('/genres', getGenres);
router.get('/', getBooks);
router.get('/:id', getBook);
router.post('/', protect, adminOnly, createBook);
router.put('/:id', protect, adminOnly, updateBook);
router.delete('/:id', protect, adminOnly, deleteBook);

// Reviews
router.get('/:id/reviews', getReviews);
router.post('/:id/reviews', protect, addReview);
router.delete('/:bookId/reviews/:reviewId', protect, deleteReview);

module.exports = router;
