/**
 * middleware/errorMiddleware.js
 * ------------------------------------------------------------------
 * Single global error handler — must be registered LAST in app.js.
 * Normalizes MySQL and JWT errors into consistent JSON responses.
 * ------------------------------------------------------------------
 */

const { NODE_ENV } = require('../config/env');

// eslint-disable-next-line no-unused-vars
const errorMiddleware = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  // MySQL duplicate entry (e.g. UNIQUE constraint on email/phone)
  if (err.code === 'ER_DUP_ENTRY') {
    statusCode = 409;
    message = 'A record with this value already exists';
  }

  // MySQL connection issues
  if (err.code === 'ECONNREFUSED' || err.code === 'PROTOCOL_CONNECTION_LOST') {
    statusCode = 503;
    message = 'Database connection error, please try again shortly';
  }

  console.error(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} →`, err);

  res.status(statusCode).json({
    success: false,
    message,
    ...(NODE_ENV === 'production' ? {} : { stack: err.stack }),
  });
};

module.exports = errorMiddleware;
