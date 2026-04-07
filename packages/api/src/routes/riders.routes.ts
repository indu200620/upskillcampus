import { Router } from 'express';
import { authMiddleware, requireRole } from '../middleware/auth.middleware';
import { toggleRiderStatus, getEarnings, updateLocation } from '../controllers/riders.controller';

const router = Router();

router.put('/me/status', authMiddleware, requireRole('RIDER'), toggleRiderStatus);
router.get('/me/earnings', authMiddleware, requireRole('RIDER'), getEarnings);
router.put('/me/location', authMiddleware, requireRole('RIDER'), updateLocation);

export const ridersRouter = router;
