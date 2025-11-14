const express = require('express');
const authMiddleware = require('../middlewares/auth');
const pool = require('../config/database');

const router = express.Router();

router.use(authMiddleware);

router.get('/referral-link', async (req, res, next) => {
  try {
    const result = await pool.query('SELECT referral_code FROM users WHERE id = $1', [req.user.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found.' });
    }

    const referralCode = result.rows[0].referral_code;
    const baseUrl = (process.env.REFERRAL_BASE_URL || 'https://bingx.example.com').replace(/\/$/, '');
    const referralLink = `${baseUrl}/?ref=${referralCode}`;

    return res.json({
      referralCode,
      referralLink
    });
  } catch (error) {
    next(error);
  }
});

router.get('/referral-history', async (req, res, next) => {
  try {
    const result = await pool.query(
      `SELECT r.id, u.email AS referred_email, r.reward_status, r.created_at, r.qualified_at
       FROM referrals r
       JOIN users u ON u.id = r.referred_id
       WHERE r.referrer_id = $1
       ORDER BY r.created_at DESC`,
      [req.user.id]
    );

    const referrals = result.rows.map((row) => ({
      id: row.id,
      referredEmail: row.referred_email,
      rewardStatus: row.reward_status,
      referredAt: row.created_at,
      qualifiedAt: row.qualified_at
    }));

    return res.json({ referrals });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
