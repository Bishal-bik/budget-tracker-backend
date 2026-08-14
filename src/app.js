const express = require('express');
const cors = require('cors');

const AuthRoutes = require('./routes/AuthRoutes');
const TransactionRoutes = require('./routes/TransactionRoutes');
const verifyToken = require('./middlewares/VerifyToken');

const app = express();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || '*'
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Budget Tracker API is running' });
});

// Routes
app.use('/auth', AuthRoutes);
app.use('/transactions', verifyToken, TransactionRoutes); // protected

module.exports = app;
