/**
 * server.js
 * ------------------------------------------------------------------
 * Entry point: verifies the MySQL pool can connect, then starts the
 * HTTP listener.
 * ------------------------------------------------------------------
 */

const app = require('./app');
const { testConnection } = require('./config/db');
const { PORT, NODE_ENV } = require('./config/env');

const start = async () => {
  await testConnection();

  const server = app.listen(PORT, () => {
    console.log(`🚀 Auth server running in ${NODE_ENV} mode on port ${PORT}`);
  });

  process.on('unhandledRejection', (err) => {
    console.error(`❌ Unhandled Rejection: ${err.message}`);
    server.close(() => process.exit(1));
  });
};

start();
