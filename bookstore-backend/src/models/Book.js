const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, trim: true, maxlength: 1000 },
}, { timestamps: true });

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 200 },
  author: { type: String, required: true, trim: true, maxlength: 100 },
  description: { type: String, trim: true, maxlength: 2000 },
  price: { type: Number, required: true, min: 0 },
  stock: { type: Number, required: true, min: 0, default: 0 },
  genre: { type: String, trim: true, maxlength: 60 },
  isbn: { type: String, trim: true, maxlength: 20 },
  imageUrl: { type: String, default: '' },
  featured: { type: Boolean, default: false },
  reviews: [reviewSchema],
  avgRating: { type: Number, default: 0 },
  reviewCount: { type: Number, default: 0 },
}, { timestamps: true });

// Indexes for fast search
bookSchema.index({ title: 'text', author: 'text', description: 'text' });
bookSchema.index({ genre: 1 });
bookSchema.index({ price: 1 });
bookSchema.index({ avgRating: -1 });

// Recalculate avgRating after reviews change
bookSchema.methods.updateRating = function () {
  if (this.reviews.length === 0) {
    this.avgRating = 0;
    this.reviewCount = 0;
  } else {
    this.avgRating = this.reviews.reduce((sum, r) => sum + r.rating, 0) / this.reviews.length;
    this.reviewCount = this.reviews.length;
  }
};

module.exports = mongoose.model('Book', bookSchema);
