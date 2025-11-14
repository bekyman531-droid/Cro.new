const crypto = require('crypto');

async function generateUniqueReferralCode(client, length = 8) {
  while (true) {
    const code = crypto.randomBytes(Math.ceil(length / 2)).toString('hex').slice(0, length).toUpperCase();
    const { rows } = await client.query('SELECT 1 FROM users WHERE referral_code = $1', [code]);
    if (rows.length === 0) {
      return code;
    }
  }
}

module.exports = {
  generateUniqueReferralCode
};
