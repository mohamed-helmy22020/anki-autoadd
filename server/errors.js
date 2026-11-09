export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  const status = Number.isInteger(error.status) ? error.status : 500;
  const message =
    status >= 500 && !error.status
      ? 'Unexpected server error.'
      : error.message || 'Unexpected server error.';

  if (status >= 500) {
    console.error(`[${req.method} ${req.originalUrl}]`, error);
  }

  res.status(status).json({
    error: message,
    ...(error.details ? { details: error.details } : {}),
  });
}
