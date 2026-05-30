// Deprecated: Use @clerk/express middleware instead.
// This file is kept for reference but no longer used by the application.

module.exports = function deprecatedRequireAuth(req, res, next) {
  console.warn('Deprecated middleware requireAuth called. Migrate to @clerk/express requireAuth()');
  return res.status(500).json({ msg: 'Deprecated auth middleware in use. Update server to use @clerk/express' });
}
