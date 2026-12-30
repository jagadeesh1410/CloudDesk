export function verifyOrigin(req, res, next) {
  if (!['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) return next();
  const origin = req.get('origin');
  if (!origin) return next();
  const allowed = process.env.CLIENT_URL?.replace(/\/$/, '');
  if (origin.replace(/\/$/, '') !== allowed) {
    return res.status(403).json({ success: false, message: 'Request origin is not allowed' });
  }
  next();
}
