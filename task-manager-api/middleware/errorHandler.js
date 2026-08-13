/**
 * Global error handling middleware.
 * Must be registered at the very end of the middleware stack (after all routes).
 * Note: Express identifies error handling middleware specifically by its 4 arguments.
 */
const errorHandler = (err, req, res, next) => {
  // Print error details locally to console for debugging/logging
  console.error('Unhandled Error:', err.stack || err.message || err);

  // Handle Mongoose Validation Error
  if (err.name === 'ValidationError') {
    const details = {};
    for (const key in err.errors) {
      details[key] = err.errors[key].message;
    }
    return res.status(400).json({
      error: "Validation failed",
      details
    });
  }

  // Handle Mongoose CastError (e.g. invalid ObjectId format)
  if (err.name === 'CastError') {
    return res.status(400).json({
      error: "Invalid ID format"
    });
  }

  // Return a generic JSON error message to the client
  res.status(500).json({
    error: "Something went wrong"
  });
};

module.exports = errorHandler;

