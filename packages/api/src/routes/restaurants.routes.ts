import { Router } from 'express';
import { authMiddleware, requireRole } from '../middleware/auth.middleware';
import {
  getRestaurants, getNearbyRestaurants, searchRestaurants, getRestaurantById, getRestaurantMenu,
  getMyRestaurant, registerRestaurant, updateMyRestaurant, setHours, toggleStatus,
  getMyMenu, createCategory, createMenuItem,
} from '../controllers/restaurants.controller';

const router = Router();

// Customer facing (public)
router.get('/', getRestaurants);
router.get('/search', searchRestaurants);
router.get('/nearby', getNearbyRestaurants);
router.get('/:id', getRestaurantById);
router.get('/:id/menu', getRestaurantMenu);

// Restaurant Owner facing (requires auth + RESTAURANT_OWNER role)
router.get('/me', authMiddleware, requireRole('RESTAURANT_OWNER'), getMyRestaurant);
router.post('/register', authMiddleware, registerRestaurant);
router.put('/me', authMiddleware, requireRole('RESTAURANT_OWNER'), updateMyRestaurant);
router.post('/me/hours', authMiddleware, requireRole('RESTAURANT_OWNER'), setHours);
router.put('/me/status', authMiddleware, requireRole('RESTAURANT_OWNER'), toggleStatus);

// Menu management
router.get('/me/menu', authMiddleware, requireRole('RESTAURANT_OWNER'), getMyMenu);
router.post('/me/categories', authMiddleware, requireRole('RESTAURANT_OWNER'), createCategory);
router.post('/me/items', authMiddleware, requireRole('RESTAURANT_OWNER'), createMenuItem);

export const restaurantsRouter = router;
