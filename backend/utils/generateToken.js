/**
 * utils/generateToken.js
 * ------------------------------------------------------------------
 * Signs a JWT containing the user's id and role. Kept as one shared
 * function so token structure/expiry is defined in exactly one place.
 * ------------------------------------------------------------------
 */

const jwt = require('jsonwebtoken');
const { JWT_SECRET, JWT_EXPIRES_IN } = require('../config/env');

const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, role: user.role }, // payload — keep it minimal, never put the password here
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );
};

module.exports = generateToken;
