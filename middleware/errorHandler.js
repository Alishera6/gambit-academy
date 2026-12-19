// Error-handling middleware (4 arguments). Catches errors passed with next(err).
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  console.error(`Error on ${req.method} ${req.url}:`, err.message);
  if (res.headersSent) return next(err);
  res
    .status(500)
    .type('html')
    .send('<h1>500 - Internal Server Error</h1><p>Something went wrong on the server.</p><p><a href="/">Back to Home</a></p>');
}

module.exports = errorHandler;
