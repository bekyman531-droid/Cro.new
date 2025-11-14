const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body } = require('express-validator');
const pool = require('../config/database');
const { handleValidationErrors } = require('../middlewares/validation');
const { createHttpError } = require('../utils/errors');
const { generateUniqueReferralCode } = require('../utils/referral');

const router = express.Router();

function buildToken(user) {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw createHttpError(500, 'JWT secret not configured.');
  }

  return jwt.sign(
    {
      email: user.email
    },
    secret,
    {
      subject: String(user.id),
      expiresIn: '7d'
    }
  );
}

router.post(
  '/signup',
  [
    body('email').isEmail().withMessage('A valid email is required.').normalizeEmail(),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters long.'),
    body('name').optional().trim().isLength({ min: 1, max: 255 }).withMessage('Name is invalid.'),
    body('referralCode').optional().trim().isLength({ min: 4, max: 16 }).withMessage('Referral code is invalid.'),
    body('usdtTonAddress').optional().trim().isLength({ min: 4, max: 255 }).withMessage('USDT TON address is invalid.')
  ],
  handleValidationErrors,
  async (req, res, next) => {
    const { email, password, name, referralCode, usdtTonAddress } = req.body;
    const normalizedReferralCode = referralCode ? referralCode.trim().toUpperCase() : null;
    const sanitizedTonAddress = typeof usdtTonAddress === 'string' ? usdtTonAddress.trim() : null;
    const sanitizedName = typeof name === 'string' ? name.trim() : null;

    const client = await pool.connect();

    try {
      await client.query('BEGIN');

      const existingUser = await client.query('SELECT id FROM users WHERE email = $1', [email]);
      if (existingUser.rows.length > 0) {
        throw createHttpError(409, 'Email is already registered.');
      }

      let referrerId = null;
      if (normalizedReferralCode) {
        const referrer = await client.query('SELECT id FROM users WHERE referral_code = $1', [normalizedReferralCode]);
        if (referrer.rows.length === 0) {
          throw createHttpError(400, 'Referral code not found.');
        }
        referrerId = referrer.rows[0].id;
      }

      const passwordHash = await bcrypt.hash(password, 10);
      const userReferralCode = await generateUniqueReferralCode(client, 8);

      const insertedUser = await client.query(
        `INSERT INTO users (email, password_hash, name, referral_code, usdt_ton_address)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING id, email, name, referral_code, usdt_ton_address, created_at`,
        [email, passwordHash, sanitizedName, userReferralCode, sanitizedTonAddress]
      );

      const user = insertedUser.rows[0];

      if (referrerId) {
        await client.query(
          `INSERT INTO referrals (referrer_id, referred_id, reward_status)
           VALUES ($1, $2, $3)
           ON CONFLICT (referrer_id, referred_id) DO NOTHING`,
          [referrerId, user.id, 'pending']
        );
      }

      await client.query('COMMIT');

      const token = buildToken(user);

      return res.status(201).json({
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          referralCode: user.referral_code,
          usdtTonAddress: user.usdt_ton_address,
          createdAt: user.created_at
        }
      });
    } catch (error) {
      await client.query('ROLLBACK');
      next(error);
    } finally {
      client.release();
    }
  }
);

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('A valid email is required.').normalizeEmail(),
    body('password').notEmpty().withMessage('Password is required.')
  ],
  handleValidationErrors,
  async (req, res, next) => {
    const { email, password } = req.body;

    try {
      const result = await pool.query(
        'SELECT id, email, name, password_hash, referral_code, usdt_ton_address, created_at FROM users WHERE email = $1',
        [email]
      );

      if (result.rows.length === 0) {
        throw createHttpError(401, 'Invalid credentials.');
      }

      const user = result.rows[0];
      const isValidPassword = await bcrypt.compare(password, user.password_hash);

      if (!isValidPassword) {
        throw createHttpError(401, 'Invalid credentials.');
      }

      const token = buildToken(user);

      return res.json({
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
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
