const User = require('../models/User');
const Book = require('../models/Book');
const Order = require('../models/Order');

// GET /api/admin/stats
exports.getStats = async (req, res, next) => {
  try {
    const [totalBooks, totalUsers, totalOrders, revenueAgg] = await Promise.all([
      Book.countDocuments(),
      User.countDocuments(),
      Order.countDocuments(),
      Order.aggregate([
        { $match: { status: { $ne: 'cancelled' } } },
        { $group: { _id: null, total: { $sum: '$totalPrice' } } },
      ]),
    ]);

    res.json({
      totalBooks,
      totalUsers,
      totalOrders,
      totalRevenue: revenueAgg[0]?.total || 0,
    });
  } catch (err) { next(err); }
};

// GET /api/admin/users
exports.getUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;
    const [users, total] = await Promise.all([
      User.find().sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      User.countDocuments(),
    ]);
    res.json({ users, page: Number(page), pages: Math.ceil(total / limit), total });
  } catch (err) { next(err); }
};

// PUT /api/admin/users/:id/role
exports.updateUserRole = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { role: req.body.role }, { new: true });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) { next(err); }
};
