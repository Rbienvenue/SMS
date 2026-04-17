const isAuthenticated = (req, res, next) => {
  if (req.session.user) return next();
  req.flash('error', 'Please login to continue');
  res.redirect('/login');
};

const isAdmin = (req, res, next) => {
  if (req.session.user && req.session.user.role === 'admin') return next();
  req.flash('error', 'Access denied. Admin only');
  res.redirect('/login');
};

const isStudent = (req, res, next) => {
  if (req.session.user && req.session.user.role === 'student') return next();
  req.flash('error', 'Access denied. Student only');
  res.redirect('/login');
};

module.exports = { isAuthenticated, isAdmin, isStudent };