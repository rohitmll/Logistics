export default function errorHandler(err, req, res, next) {
  console.error(err);

  const status = err.statusCode || 500;
  const errorCode = err.errorCode || null;

  // Consistent error response shape
  const response = {
    success: false,
    message: err.message || "Internal Server Error",
    errorCode,
  };
  if (process.env.NODE_ENV !== "production") {
    response.stack = err.stack;
  }
  res.status(status).json(response);
}
