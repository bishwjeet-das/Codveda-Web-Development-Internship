export function notFound(req, res) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

// Centralized error handler normalizing Mongoose and JWT errors
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, _req, res, _next) {
  let status = err.statusCode || 500;
  let message = err.message || "Internal server error";

  if (err.name === "CastError") {
    status = 400;
    message = `Invalid identifier format for ${err.path}`;
  } else if (err.name === "ValidationError") {
    status = 400;
    message = Object.values(err.errors)
      .map((item) => item.message)
      .join(". ");
  } else if (err.code === 11000) {
    status = 409;
    const field = Object.keys(err.keyPattern || {})[0] || "field";
    message = `An account with that ${field} already exists.`;
  } else if (err.name === "JsonWebTokenError") {
    status = 401;
    message = "Invalid authentication token.";
  } else if (err.name === "TokenExpiredError") {
    status = 401;
    message = "Your session has expired. Please sign in again.";
  }

  if (status >= 500) {
    console.error("[Server Error]", err);
    if (process.env.NODE_ENV === "production") {
      message = "Internal server error";
    }
  }

  res.status(status).json({
    success: false,
    message,
  });
}
