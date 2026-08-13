/**
 * Middleware to validate Content-Type header on POST and PUT requests.
 * Rejects requests if Content-Type is not 'application/json' or contains it.
 * Returns HTTP 400 with a JSON error message.
 */
const validateJson = (req, res, next) => {
  const method = req.method;

  // We only validate Content-Type for POST and PUT requests which transmit bodies.
  if (method === 'POST' || method === 'PUT') {
    const contentType = req.headers['content-type'];

    // Check if Content-Type header exists and matches 'application/json'
    if (!contentType || !contentType.toLowerCase().includes('application/json')) {
      return res.status(400).json({
        error: "Content-Type must be application/json"
      });
    }
  }

  next();
};

module.exports = validateJson;
