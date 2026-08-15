const express = require('express');
const router = express.Router();
const TransactionController = require('../controllers/TransactionController');

// Note: verifyToken middleware is applied where this router is mounted (see app.js)
router.get('/summary', TransactionController.getSummary);
router.get('/monthly', TransactionController.getMonthlyTrends);
router.get('/', TransactionController.getTransactions);
router.get('/:id', TransactionController.getTransactionById);
router.post('/', TransactionController.createTransaction);
router.put('/:id', TransactionController.updateTransaction);
router.delete('/:id', TransactionController.deleteTransaction);

module.exports = router;
