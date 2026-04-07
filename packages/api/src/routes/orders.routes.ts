import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.middleware';
import { createOrder, getOrders, getOrderById, updateOrderStatus, cancelOrder, submitReview } from '../controllers/orders.controller';

const router = Router();

// Customer Orders (all require auth)
router.post('/', authMiddleware, createOrder);
router.get('/', authMiddleware, getOrders);
router.get('/:id', authMiddleware, getOrderById);
router.put('/:id/status', authMiddleware, updateOrderStatus);
router.post('/:id/cancel', authMiddleware, cancelOrder);
router.post('/:id/review', authMiddleware, submitReview);

export const ordersRouter = router;
