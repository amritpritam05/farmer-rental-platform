/**
 * controllers/authController.js
 * ------------------------------------------------------------------
 * All auth business logic: register, login, get current user, logout.
 * Uses raw parameterized SQL via mysql2's pool — every query uses `?`
 * placeholders (never string-concatenated values) to prevent SQL
 * injection.
 * ------------------------------------------------------------------
 */

const bcrypt = require('bcryptjs');
const { pool } = require('../config/db');
const generateToken = require('../utils/generateToken');

/**
 * POST /api/auth/register
 * Creates a new user with a bcrypt-hashed password.
 */
const register = async (req, res, next) => {
  try {
    const { name, email, phone, password, role } = req.body;

    // Check for an existing account with this email OR phone in one query.
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ? OR phone = ?', [
      email,
      phone,
    ]);

    if (existing.length > 0) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email or phone already exists',
      });
    }

    // Hash the password BEFORE it ever touches the database.
    // 10 salt rounds is a solid default: strong enough, ~100ms cost.
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const [result] = await pool.query(
      'INSERT INTO users (name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)',
      [name, email, phone, hashedPassword, role]
    );

    const newUser = {
      id: result.insertId,
      name,
      email,
      phone,
      role,
    };

    const token = generateToken(newUser);

    // 201 Created — a new resource (the user) was created.
    return res.status(201).json({
      success: true,
      message: 'Registration successful',
      data: { user: newUser, token },
    });
  } catch (error) {
    next(error); // forwarded to the global error handler
  }
};

/**
 * POST /api/auth/login
 * Verifies credentials and issues a JWT.
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const [rows] = await pool.query(
      'SELECT id, name, email, phone, password, role, is_active FROM users WHERE email = ?',
      [email]
    );

    // Deliberately vague message ("Invalid email or password") for both
    // "no such user" and "wrong password" cases — telling an attacker
    // WHICH one was wrong makes it easier to enumerate valid accounts.
    if (rows.length === 0) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const user = rows[0];

    if (!user.is_active) {
      return res.status(403).json({ success: false, message: 'This account has been deactivated' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const token = generateToken(user);

    // Never send the password hash back, even though we selected it
    // for the bcrypt.compare() call above.
    delete user.password;

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      data: { user, token },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/auth/me
 * Returns the currently authenticated user. Requires `protect` middleware
 * to have already run and attached `req.user`.
 */
const getMe = async (req, res, next) => {
  try {
    return res.status(200).json({ success: true, data: { user: req.user } });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/auth/logout
 * ------------------------------------------------------------------
 * JWTs are stateless — the server doesn't "store" a session to delete,
 * so there is no server-side action that invalidates a token before
 * its natural expiry. Real logout happens on the CLIENT: delete the
 * stored token (e.g. AsyncStorage.removeItem('token') in the mobile app).
 *
 * This endpoint exists for two practical reasons:
 * 1. Gives the frontend one consistent API to call on logout, so the
 *    client logic doesn't need a special "no backend call" case.
 * 2. Leaves a documented seam for a future upgrade: a token blocklist
 *    (e.g. store revoked token IDs in Redis/MySQL with a TTL) if you
 *    later need immediate, server-side token revocation.
 * ------------------------------------------------------------------
 */
const logout = async (req, res) => {
  return res.status(200).json({
    success: true,
    message: 'Logged out successfully. Please remove the token on the client.',
  });
};

module.exports = { register, login, getMe, logout };
