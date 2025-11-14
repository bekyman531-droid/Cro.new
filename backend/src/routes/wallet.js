const express = require('express');
const authMiddleware = require('../middlewares/auth');

const router = express.Router();

router.use(authMiddleware);

router.get('/deposit-address', (req, res) => {
  const walletAddress = process.env.USDT_WALLET_ADDRESS || 'UQAaBcDeFgHiJkLmNoPqRsTuVwXyZ123456789AbCdEfGhIjK';
  
  return res.json({
    address: walletAddress,
    network: 'TON',
    currency: 'USDT'
  });
});

module.exports = router;
