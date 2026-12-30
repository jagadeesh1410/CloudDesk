export function notFound(req, res) {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.originalUrl} not found` });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  if (error?.code === 11000) {
    return res.status(409).json({ success: false, message: 'A record with that value already exists' });
  }
  if (error?.name === 'CastError') {
    return res.status(400).json({ success: false, message: 'Invalid ID format' });
  }
  if (error?.name === 'ValidationError') {
    const fields = Object.fromEntries(Object.entries(error.errors).map(([key, value]) => [key, value.message]));
    return res.status(400).json({ success: false, message: 'Validation failed', fields });
  }
  const status = error.status || 500;
  const message = process.env.NODE_ENV === 'production' && status === 500
    ? 'An unexpected server error occurred'
    : error.message || 'An unexpected server error occurred';
  res.status(status).json({ success: false, message });
}
