const express = require('express');
const { body } = require('express-validator');
const authMiddleware = require('../middlewares/auth');
const { handleValidationErrors } = require('../middlewares/validation');
const pool = require('../config/database');
const { createHttpError } = require('../utils/errors');

const router = express.Router();

router.use(authMiddleware);

router.post(
  '/',
  [
    body('txid').trim().isLength({ min: 6 }).withMessage('A valid transaction identifier is required.'),
    body('amount').isFloat({ gt: 0 }).withMessage('Deposit amount must be greater than zero.')
  ],
  handleValidationErrors,
  async (req, res, next) => {
    const { txid, amount } = req.body;
    const userId = req.user.id;

    try {
      const normalizedTxId = txid.trim();

      const existingTx = await pool.query('SELECT id FROM deposits WHERE txid = $1', [normalizedTxId]);
      if (existingTx.rows.length > 0) {
        throw createHttpError(409, 'Transaction has already been submitted.');
      }

      const insertResult = await pool.query(
        `INSERT INTO deposits (user_id, txid, amount, status)
         VALUES ($1, $2, $3, 'Pending')
         RETURNING id, status, txid, created_at`,
        [userId, normalizedTxId, amount]
      );

      await updateReferralQualification(userId, amount);

      const deposit = insertResult.rows[0];

      return res.status(201).json({
        message: 'Deposit request submitted.',
        deposit: {
          id: deposit.id,
          txid: deposit.txid,
          status: deposit.status,
          submittedAt: deposit.created_at
        }
      });
    } catch (error) {
      next(error);
    }
  }
);

async function updateReferralQualification(userId, amount) {
  if (Number(amount) < 10) {
    return;
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const referralResult = await client.query(
      `SELECT id, reward_status FROM referrals WHERE referred_id = $1 FOR UPDATE`,
      [userId]
    );

    if (referralResult.rows.length === 0) {
      await client.query('COMMIT');
      return;
    }

    const referral = referralResult.rows[0];
    if (referral.reward_status !== 'pending') {
      await client.query('COMMIT');
      return;
    }

    await client.query(
      `UPDATE referrals SET reward_status = $1, qualified_at = NOW() WHERE id = $2`,
      ['qualified', referral.id]
    );

    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

module.exports = router;
