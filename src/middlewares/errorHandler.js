function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  const status = err.status || 500;
  const message = status === 500 ? 'An unexpected error occurred.' : err.message;

  if (status === 500) {
    console.error('Internal error:', err);
  }

  res.status(status).json({ error: message });
}

module.exports = errorHandler;
