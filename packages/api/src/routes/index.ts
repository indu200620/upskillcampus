import { Express } from 'express';
import { authRouter } from './auth.routes';
import { usersRouter } from './users.routes';
import { restaurantsRouter } from './restaurants.routes';
import { ordersRouter } from './orders.routes';
import { ridersRouter } from './riders.routes';
import { paymentsRouter } from './payments.routes';

export function setupRoutes(app: Express) {
  app.get('/api/health', (req, res) => res.json({ status: 'ok', brand: 'FoodRush' }));
  
  app.use('/api/auth', authRouter);
  app.use('/api/users', usersRouter);
  app.use('/api/restaurants', restaurantsRouter);
  app.use('/api/orders', ordersRouter);
  app.use('/api/riders', ridersRouter);
  app.use('/api/payments', paymentsRouter);
}
