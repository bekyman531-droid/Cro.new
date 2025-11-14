const jwt = require('jsonwebtoken');
const { createHttpError } = require('../utils/errors');

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(createHttpError(401, 'Authentication required.'));
  }

  const token = authHeader.split(' ')[1];
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    return next(createHttpError(500, 'JWT secret not configured.'));
  }

  try {
    const payload = jwt.verify(token, secret);
    req.user = {
      id: payload.sub,
      email: payload.email
    };
    next();
  } catch (error) {
    next(createHttpError(401, 'Invalid or expired token.'));
  }
}

module.exports = authMiddleware;
