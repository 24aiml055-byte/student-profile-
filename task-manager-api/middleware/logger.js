
/**
 * Custom request logging middleware.
 * Logs the HTTP Method, Request URL, and current ISO timestamp to the console.
 * Format: [HTTP_METHOD] [URL] - [TIMESTAMP]
 * Example: GET /tasks - 2026-07-28T10:30:20Z
 */
const logger = (req, res, next) => {
  const method = req.method;
  // Use req.originalUrl to capture the complete path (including parent routes)
  const url = req.originalUrl || req.url;
  const timestamp = new Date().toISOString();

  console.log(`${method} ${url} - ${timestamp}`);
  next();
};

module.exports = logger;
