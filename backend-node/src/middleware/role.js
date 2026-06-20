/**
 * Middleware: only allows users with role === 'photographer'
 * Must be used AFTER the auth middleware.
 */
function photographerGuard(req, res, next) {
  if (req.user && req.user.role === 'photographer') {
    return next();
  }
  return res.status(403).json({ error: 'Photographer account required for this action' });
}

module.exports = photographerGuard;
