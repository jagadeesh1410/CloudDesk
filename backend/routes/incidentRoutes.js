import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { incidentValidator } from '../validators/incidentValidators.js';
import { validate } from '../middleware/validate.js';
import { createIncident, listIncidents, getIncident, updateIncident, deleteIncident } from '../controllers/incidentController.js';

const router = Router();
router.use(authenticate);
router.post('/', incidentValidator, validate, createIncident);
router.get('/', listIncidents);
router.get('/:id', getIncident);
router.put('/:id', incidentValidator, validate, updateIncident);
router.delete('/:id', deleteIncident);

export default router;
