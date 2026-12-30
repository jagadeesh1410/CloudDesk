import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { dashboardStats } from '../controllers/dashboardController.js';

const router = Router();
router.get('/stats', authenticate, dashboardStats);
export default router;
