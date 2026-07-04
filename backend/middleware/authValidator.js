/**
 * middleware/authValidator.js
 * ------------------------------------------------------------------
 * express-validator rule chains for register/login. Kept separate
 * from the controller so validation rules are declarative and
 * reusable, and controllers stay focused on business logic.
 * ------------------------------------------------------------------
 */

const { body, validationResult } = require('express-validator');

const registerValidationRules = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),

  body('email').trim().isEmail().withMessage('Please provide a valid email').normalizeEmail(),

  body('phone')
    .trim()
    .matches(/^[6-9]\d{9}$/)
    .withMessage('Phone must be a valid 10-digit number'),

  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long'),

  body('role')
    .isIn(['Farmer', 'Owner'])
    .withMessage('Role must be either Farmer or Owner'),
];

const loginValidationRules = [
  body('email').trim().isEmail().withMessage('Please provide a valid email').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
];

/**
 * Runs after the rule chains above. If any rule failed, short-circuits
 * with a 400 and a list of messages instead of letting bad data reach
 * the controller/database.
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  next();
};

module.exports = { registerValidationRules, loginValidationRules, validate };
