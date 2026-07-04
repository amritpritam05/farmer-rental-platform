/**
 * middleware/authMiddleware.js
 * ------------------------------------------------------------------
 * Protects routes by requiring a valid JWT in the Authorization
 * header: `Authorization: Bearer <token>`.
 *
 * On success, attaches the decoded payload to `req.user` so any
 * downstream controller can read `req.user.id` / `req.user.role`.
 * ------------------------------------------------------------------
 */

const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/env');
const { pool } = require('../config/db');

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'Not authorized, no token provided' });
    }

    const token = authHeader.split(' ')[1];

    // Throws JsonWebTokenError / TokenExpiredError if invalid/expired —
    // both are caught below and turned into a clean 401.
    const decoded = jwt.verify(token, JWT_SECRET);

    // Re-check the user still exists & is active — handles the case
    // where a valid token exists for an account that was since deleted
    // or deactivated.
    const [rows] = await pool.query(
      'SELECT id, name, email, phone, role, is_active FROM users WHERE id = ?',
      [decoded.id]
    );

    if (rows.length === 0 || !rows[0].is_active) {
      return res.status(401).json({ success: false, message: 'User no longer exists or is inactive' });
    }

    req.user = rows[0]; // available to every controller after this middleware
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ success: false, message: 'Session expired, please log in again' });
    }
    return res.status(401).json({ success: false, message: 'Not authorized, invalid token' });
  }
};

/**
 * Optional role guard, usable as: protect, authorize('Owner')
 * Layer this AFTER protect — it reads req.user which protect sets.
 */
const authorize = (...allowedRoles) => (req, res, next) => {
  if (!req.user || !allowedRoles.includes(req.user.role)) {
    return res.status(403).json({ success: false, message: 'You do not have permission for this action' });
  }
  next();
};

module.exports = { protect, authorize };
