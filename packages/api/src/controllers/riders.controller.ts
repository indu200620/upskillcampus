import { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middleware/auth.middleware';

const prisma = new PrismaClient();

// PUT /api/riders/me/status — toggle online/offline
export const toggleRiderStatus = async (req: AuthRequest, res: Response) => {
  try {
    const rider = await prisma.rider.findUnique({ where: { userId: req.user!.userId } });
    if (!rider) return res.status(404).json({ error: 'Rider profile not found' });

    const updated = await prisma.rider.update({
      where: { id: rider.id },
      data: { isOnline: !rider.isOnline },
    });
    res.json({ isOnline: updated.isOnline });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// GET /api/riders/me/earnings
export const getEarnings = async (req: AuthRequest, res: Response) => {
  try {
    const rider = await prisma.rider.findUnique({ where: { userId: req.user!.userId } });
    if (!rider) return res.status(404).json({ error: 'Rider profile not found' });

    // Get recent deliveries for breakdown
    const recentOrders = await prisma.order.findMany({
      where: { riderId: rider.id, status: 'DELIVERED' },
      orderBy: { actualDeliveryTime: 'desc' },
      take: 50,
      select: { id: true, orderNumber: true, total: true, deliveryFee: true, actualDeliveryTime: true, placedAt: true },
    });

    // Calculate weekly earnings
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const weeklyOrders = recentOrders.filter(o => o.actualDeliveryTime && o.actualDeliveryTime > oneWeekAgo);
    const weeklyTotal = weeklyOrders.reduce((sum, o) => sum + o.deliveryFee, 0);

    res.json({
      todayEarnings: rider.todayEarnings,
      weeklyTotal,
      totalEarnings: rider.totalEarnings,
      totalDeliveries: rider.totalDeliveries,
      recentDeliveries: recentOrders.slice(0, 20),
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// PUT /api/riders/me/location — update current location
export const updateLocation = async (req: AuthRequest, res: Response) => {
  try {
    const { lat, lng } = req.body;
    const rider = await prisma.rider.findUnique({ where: { userId: req.user!.userId } });
    if (!rider) return res.status(404).json({ error: 'Rider profile not found' });

    await prisma.rider.update({
      where: { id: rider.id },
      data: { currentLat: lat, currentLng: lng },
    });
    res.json({ message: 'Location updated' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
