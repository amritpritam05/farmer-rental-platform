/**
 * config/env.js
 * ------------------------------------------------------------------
 * Single source of truth for environment variables. Fails fast at
 * boot if anything required for DB or JWT is missing, instead of
 * crashing later mid-request.
 * ------------------------------------------------------------------
 */

const dotenv = require('dotenv');
dotenv.config();

const REQUIRED_VARS = ['DB_HOST', 'DB_USER', 'DB_NAME', 'JWT_SECRET'];
const missing = REQUIRED_VARS.filter((key) => process.env[key] === undefined);

if (missing.length > 0) {
  console.error(`❌ Missing required environment variables: ${missing.join(', ')}`);
  process.exit(1);
}

module.exports = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: process.env.PORT || 5000,

  DB_HOST: process.env.DB_HOST,
  DB_PORT: process.env.DB_PORT || 3306,
  DB_USER: process.env.DB_USER,
  DB_PASSWORD: process.env.DB_PASSWORD || '',
  DB_NAME: process.env.DB_NAME,

  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',

  CLIENT_ORIGIN: process.env.CLIENT_ORIGIN || '*',
};
