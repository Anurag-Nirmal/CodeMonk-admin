// Admin only middleware - all authenticated users are admins
exports.adminOnly = async (req, res, next) => {
  if (!req.user) {
    return res.status(403).json({
      success: false,
      message: 'This route is accessible to admins only',
    });
  }

  next();
};
