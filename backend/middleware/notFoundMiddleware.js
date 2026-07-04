/**
 * middleware/notFoundMiddleware.js
 * ------------------------------------------------------------------
 * Catches unmatched routes and turns them into a clean JSON 404
 * instead of Express's default HTML page.
 * ------------------------------------------------------------------
 */

const notFoundMiddleware = (req, res, next) => {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

module.exports = notFoundMiddleware;
