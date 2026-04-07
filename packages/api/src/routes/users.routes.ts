import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.middleware';
import { getProfile, updateProfile, uploadAvatar, getAddresses, addAddress, updateAddress, deleteAddress } from '../controllers/users.controller';

const router = Router();

// Profile (all require auth)
router.get('/me', authMiddleware, getProfile);
router.put('/me', authMiddleware, updateProfile);
router.post('/me/avatar', authMiddleware, uploadAvatar);

// Addresses
router.get('/me/addresses', authMiddleware, getAddresses);
router.post('/me/addresses', authMiddleware, addAddress);
router.put('/me/addresses/:id', authMiddleware, updateAddress);
router.delete('/me/addresses/:id', authMiddleware, deleteAddress);

export const usersRouter = router;
