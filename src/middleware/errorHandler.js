// TODO: Implement centralized error handler
// - Log error
// - Return JSON:
// { success: false, message: "Internal Server Error" }

const errorHandler = (err, req, res, next) => {
  // TODO
  console.error(err); // Log the error for debugging purposes

  // Send a generic error response to the client
  res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
};

module.exports = errorHandler;
