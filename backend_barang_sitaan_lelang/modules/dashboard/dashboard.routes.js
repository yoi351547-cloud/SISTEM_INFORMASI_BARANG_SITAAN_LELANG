import { Router } from 'express';
import { authenticateToken } from '../../middlewares/authMiddleware.js';
import { getSummary, getActivity } from './dashboard.controller.js';

const router = Router();

router.get('/summary', authenticateToken, getSummary);
router.get('/activity', authenticateToken, getActivity);

export default router;
