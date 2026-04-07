import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { setupRoutes } from './routes';
import { setupSocketHandlers } from './socket';
import { errorHandler } from './middleware/errorHandler';
import { rateLimiter } from './middleware/rateLimiter';
import { connectMongoDB } from './config/db';

const app = express();
const httpServer = createServer(app);
export const io = new Server(httpServer, {
  cors: { origin: process.env.CLIENT_URLS?.split(',') || '*', credentials: true }
});

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URLS?.split(',') || '*', credentials: true }));
app.use(compression());
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(rateLimiter);

setupRoutes(app);
setupSocketHandlers(io);
app.use(errorHandler);

// Connect MongoDB on startup
connectMongoDB();

httpServer.listen(process.env.PORT || 4000, () => {
  console.log(`🚀 FoodRush API running on port ${process.env.PORT || 4000}`);
});
