/**
 * routes/authRoutes.js
 * ------------------------------------------------------------------
 * Maps URLs to controller functions and attaches the appropriate
 * validation / auth middleware to each route.
 * ------------------------------------------------------------------
 */

const express = require('express');
const router = express.Router();

const { register, login, getMe, logout } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const {
  registerValidationRules,
  loginValidationRules,
  validate,
} = require('../middleware/authValidator');

// Public routes
router.post('/register', registerValidationRules, validate, register);
router.post('/login', loginValidationRules, validate, login);

// Protected routes — `protect` runs first and populates req.user
router.get('/me', protect, getMe);
router.post('/logout', protect, logout);

module.exports = router;
