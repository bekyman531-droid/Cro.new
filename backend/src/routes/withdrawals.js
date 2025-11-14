const express = require('express');
const { body } = require('express-validator');
const authMiddleware = require('../middlewares/auth');
const { handleValidationErrors } = require('../middlewares/validation');
const pool = require('../config/database');
const { createHttpError } = require('../utils/errors');

const MIN_WITHDRAWAL_AMOUNT = 20;

const router = express.Router();

router.use(authMiddleware);

router.post(
  '/',
  [
    body('amount')
      .isFloat({ gt: 0 })
      .withMessage('Withdrawal amount must be provided.'),
    body('usdtTonAddress')
      .optional()
      .trim()
      .isLength({ min: 4, max: 255 })
      .withMessage('USDT TON address is invalid.')
  ],
  handleValidationErrors,
  async (req, res, next) => {
    const { amount, usdtTonAddress } = req.body;
    const userId = req.user.id;

    if (Number(amount) < MIN_WITHDRAWAL_AMOUNT) {
      return next(createHttpError(400, `Minimum withdrawal amount is ${MIN_WITHDRAWAL_AMOUNT}.`));
    }

    try {
      const result = await pool.query(
        `INSERT INTO withdrawals (user_id, amount, usdt_ton_address, status)
         VALUES ($1, $2, $3, 'Pending')
         RETURNING id, amount, status, created_at`,
        [userId, amount, usdtTonAddress || null]
      );

      const withdrawal = result.rows[0];

      return res.status(201).json({
        message: 'Withdrawal request submitted.',
        withdrawal: {
          id: withdrawal.id,
          amount: withdrawal.amount,
          status: withdrawal.status,
          submittedAt: withdrawal.created_at
        }
      });
    } catch (error) {
      next(error);
    }
  }
);

module.exports = router;
