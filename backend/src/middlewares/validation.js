const { validationResult } = require('express-validator');

function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const formatted = errors.array().map((error) => ({
      field: error.param,
      message: error.msg
    }));
    return res.status(400).json({ errors: formatted });
  }
  next();
}

module.exports = {
  handleValidationErrors
};
