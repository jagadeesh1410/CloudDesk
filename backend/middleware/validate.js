import { validationResult } from 'express-validator';

export function validate(req, res, next) {
  const result = validationResult(req);
  if (result.isEmpty()) return next();
  const fields = Object.fromEntries(result.array().map((item) => [item.path || item.param, item.msg]));
  return res.status(400).json({ success: false, message: 'Validation failed', fields });
}
