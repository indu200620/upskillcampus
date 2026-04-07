import { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middleware/auth.middleware';
import { io } from '../index';

const prisma = new PrismaClient();

// POST /api/orders — create order, deduct coins, emit socket event
export const createOrder = async (req: AuthRequest, res: Response) => {
  try {
    const { restaurantId, items, paymentMethod, deliveryAddress, specialInstructions, foodrushCoinsUsed = 0 } = req.body;
    const customerId = req.user!.userId;

    // Calculate totals
    let subtotal = 0;
    const orderItems: any[] = [];

    for (const item of items) {
      const menuItem = await prisma.menuItem.findUnique({ where: { id: item.menuItemId } });
      if (!menuItem) return res.status(400).json({ error: `Menu item ${item.menuItemId} not found` });

      const price = menuItem.discountedPrice || menuItem.price;
      subtotal += price * item.quantity;
      orderItems.push({ menuItemId: menuItem.id, name: menuItem.name, price, quantity: item.quantity, addons: item.addons || null });
    }

    const deliveryFee = subtotal > 500 ? 0 : 30;
    const taxes = Math.round(subtotal * 0.05);
    const coinDiscount = Math.min(foodrushCoinsUsed, subtotal * 0.1); // max 10% discount from coins
    const total = subtotal + deliveryFee + taxes - coinDiscount;

    // Deduct coins from wallet
    if (foodrushCoinsUsed > 0) {
      const wallet = await prisma.wallet.findUnique({ where: { userId: customerId } });
      if (!wallet || wallet.coins < foodrushCoinsUsed) {
        return res.status(400).json({ error: 'Insufficient FoodRush coins' });
      }
      await prisma.wallet.update({
        where: { userId: customerId },
        data: { coins: { decrement: foodrushCoinsUsed } },
      });
      await prisma.walletTransaction.create({
        data: { walletId: wallet.id, type: 'DEBIT', amount: coinDiscount, coins: foodrushCoinsUsed, description: 'FoodRush coins used for order' },
      });
    }

    // Get restaurant address for snapshot
    const restaurant = await prisma.restaurant.findUnique({ where: { id: restaurantId } });
    if (!restaurant) return res.status(404).json({ error: 'Restaurant not found' });

    const order = await prisma.order.create({
      data: {
        customerId,
        restaurantId,
        paymentMethod,
        subtotal,
        deliveryFee,
        taxes,
        discount: coinDiscount,
        total,
        foodrushCoinsUsed,
        deliveryAddress,
        restaurantAddress: { name: restaurant.name, address: restaurant.address, lat: restaurant.lat, lng: restaurant.lng },
        specialInstructions,
        items: { create: orderItems },
        statusHistory: { create: { status: 'PLACED', note: 'Order placed by customer' } },
      },
      include: { items: true, statusHistory: true },
    });

    // Emit socket event to restaurant room
    io.to(`restaurant_${restaurantId}`).emit('new_order', order);

    res.status(201).json(order);
  } catch (error: any) {
    console.error('createOrder error:', error);
    res.status(500).json({ error: error.message || 'Failed to create order' });
  }
};

// GET /api/orders — order history for customer
export const getOrders = async (req: AuthRequest, res: Response) => {
  try {
    const orders = await prisma.order.findMany({
      where: { customerId: req.user!.userId },
      orderBy: { placedAt: 'desc' },
      include: { items: true, statusHistory: { orderBy: { timestamp: 'asc' } } },
    });
    res.json({ orders });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// GET /api/orders/:id — order detail with full status history
export const getOrderById = async (req: AuthRequest, res: Response) => {
  try {
    const order = await prisma.order.findUnique({
      where: { id: req.params.id },
      include: {
        items: true,
        statusHistory: { orderBy: { timestamp: 'asc' } },
        restaurant: { select: { name: true, phone: true, address: true } },
      },
    });
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json(order);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// PUT /api/orders/:id/status — update order status, emit socket
export const updateOrderStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { status, note } = req.body;
    const orderId = req.params.id;

    const order = await prisma.order.update({
      where: { id: orderId },
      data: {
        status,
        statusHistory: { create: { status, note: note || `Status updated to ${status}` } },
      },
      include: { statusHistory: { orderBy: { timestamp: 'asc' } } },
    });

    // Emit to customer room
    io.to(`customer_${order.customerId}`).emit('order_status_update', { orderId, status, statusHistory: order.statusHistory });
    // Also emit to restaurant room
    io.to(`restaurant_${order.restaurantId}`).emit('order_status_update', { orderId, status });

    res.json(order);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// POST /api/orders/:id/cancel
export const cancelOrder = async (req: AuthRequest, res: Response) => {
  try {
    const order = await prisma.order.findUnique({ where: { id: req.params.id } });
    if (!order) return res.status(404).json({ error: 'Order not found' });
    if (!['PLACED', 'CONFIRMED'].includes(order.status)) {
      return res.status(400).json({ error: 'Order cannot be cancelled at this stage' });
    }

    const updated = await prisma.order.update({
      where: { id: req.params.id },
      data: {
        status: 'CANCELLED',
        statusHistory: { create: { status: 'CANCELLED', note: 'Order cancelled by customer' } },
      },
    });

    io.to(`restaurant_${order.restaurantId}`).emit('order_cancelled', { orderId: order.id });
    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// POST /api/orders/:id/review
export const submitReview = async (req: AuthRequest, res: Response) => {
  try {
    const { foodRating, deliveryRating, comment } = req.body;
    const order = await prisma.order.findUnique({ where: { id: req.params.id } });
    if (!order) return res.status(404).json({ error: 'Order not found' });

    const review = await prisma.review.create({
      data: {
        orderId: order.id,
        customerId: req.user!.userId,
        restaurantId: order.restaurantId,
        riderId: order.riderId,
        foodRating,
        deliveryRating,
        comment,
      },
    });

    res.status(201).json(review);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
