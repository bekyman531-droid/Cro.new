const express = require('express');
const { body } = require('express-validator');
const authMiddleware = require('../middlewares/auth');
const { handleValidationErrors } = require('../middlewares/validation');
const pool = require('../config/database');

const router = express.Router();

router.use(authMiddleware);

router.post(
  '/',
  [body('usdtTonAddress').optional().trim().isLength({ min: 4, max: 255 }).withMessage('USDT TON address is invalid.')],
  handleValidationErrors,
  async (req, res, next) => {
    const { usdtTonAddress } = req.body;
    const userId = req.user.id;

    try {
      if (typeof usdtTonAddress !== 'undefined') {
        const sanitizedAddress = typeof usdtTonAddress === 'string' ? usdtTonAddress.trim() : null;
        await pool.query('UPDATE users SET usdt_ton_address = $1 WHERE id = $2', [sanitizedAddress, userId]);
      }

      const userResult = await pool.query(
        'SELECT id, email, referral_code, usdt_ton_address, created_at FROM users WHERE id = $1',
        [userId]
      );

      if (userResult.rows.length === 0) {
        return res.status(404).json({ error: 'User not found.' });
      }

      const user = userResult.rows[0];

      return res.json({
        user: {
          id: user.id,
          email: user.email,
          referralCode: user.referral_code,
          usdtTonAddress: user.usdt_ton_address,
          createdAt: user.created_at
        }
      });
    } catch (error) {
      next(error);
    }
  }
);

module.exports = router;
