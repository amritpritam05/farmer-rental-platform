/**
 * config/db.js
 * ------------------------------------------------------------------
 * Creates a MySQL connection POOL (not a single connection).
 *
 * Why a pool:
 * - A single connection can only run one query at a time; under
 *   concurrent requests (multiple users registering/logging in at
 *   once) it becomes a bottleneck and can hang the server.
 * - The pool hands out and reuses connections automatically, and
 *   `promise()` lets every query be used with async/await instead
 *   of callback-style code.
 * ------------------------------------------------------------------
 */

const mysql = require('mysql2');
const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME } = require('./env');

const pool = mysql
  .createPool({
    host: DB_HOST,
    port: DB_PORT,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    waitForConnections: true,
    connectionLimit: 10, // max simultaneous connections handed out
    queueLimit: 0, // 0 = unlimited queued requests waiting for a free connection
  })
  .promise();

/**
 * Quick boot-time check: fail loudly if MySQL is unreachable,
 * rather than only discovering it on the first login attempt.
 */
const testConnection = async () => {
  try {
    const conn = await pool.getConnection();
    console.log('✅ MySQL connected successfully');
    conn.release(); // return the connection to the pool, don't close the pool itself
  } catch (error) {
    console.error(`❌ MySQL connection failed: ${error.message}`);
    process.exit(1);
  }
};

module.exports = { pool, testConnection };
