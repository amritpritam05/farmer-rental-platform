/**
 * app.js
 * ------------------------------------------------------------------
 * Express app configuration — separated from server.js so it can be
 * imported into tests without opening a real port or DB connection.
 * ------------------------------------------------------------------
 */

const express = require('express');
const cors = require('cors');

const { CLIENT_ORIGIN } = require('./config/env');
const authRoutes = require('./routes/authRoutes');
const notFoundMiddleware = require('./middleware/notFoundMiddleware');
const errorMiddleware = require('./middleware/errorMiddleware');

const app = express();

app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (req, res) => {
  res.status(200).json({ success: true, message: 'Auth API is healthy' });
});

app.use('/api/auth', authRoutes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

module.exports = app;
