import { body } from 'express-validator';

export const incidentValidator = [
  body('title').trim().isLength({ min: 3, max: 120 }).withMessage('Title must be between 3 and 120 characters'),
  body('description').trim().isLength({ min: 10, max: 5000 }).withMessage('Description must be between 10 and 5000 characters'),
  body('category').isIn(['Network', 'Software', 'Hardware', 'Server', 'Security', 'Other']).withMessage('Select a valid category'),
  body('priority').isIn(['Low', 'Medium', 'High', 'Critical']).withMessage('Select a valid priority'),
  body('status').isIn(['Open', 'In Progress', 'Resolved']).withMessage('Select a valid status')
];
