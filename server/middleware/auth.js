const isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) return next();
  res.status(401).json({ error: 'Unauthorized. Please login with Discord.' });
};

const isAdmin = (req, res, next) => {
  if (req.isAuthenticated() && req.user.role === 'admin') return next();
  res.status(403).json({ error: 'Forbidden. Admin access required.' });
};

const isModerator = (req, res, next) => {
  if (req.isAuthenticated() && ['admin', 'moderator'].includes(req.user.role)) return next();
  res.status(403).json({ error: 'Forbidden. Moderator access required.' });
};

module.exports = { isAuthenticated, isAdmin, isModerator };
