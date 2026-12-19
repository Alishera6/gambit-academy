// Custom logger middleware: prints the HTTP method and URL of every request.
function logger(req, res, next) {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next(); // pass control to the next middleware / route
}

module.exports = logger;
