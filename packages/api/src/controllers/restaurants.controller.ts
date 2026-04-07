import { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middleware/auth.middleware';

const prisma = new PrismaClient();

// GET /api/restaurants — list with filters
export const getRestaurants = async (req: AuthRequest, res: Response) => {
  try {
    const { city, cuisine, rating, isOpen, page = '1', limit = '20' } = req.query;

    const where: any = { isActive: true, isVerified: true };
    if (city) where.city = { equals: String(city), mode: 'insensitive' };
    if (cuisine) where.cuisine = { has: String(cuisine) };
    if (rating) where.avgRating = { gte: parseFloat(String(rating)) };
    if (isOpen !== undefined) where.isOpen = isOpen === 'true';

    const skip = (parseInt(String(page)) - 1) * parseInt(String(limit));

    const [restaurants, total] = await Promise.all([
      prisma.restaurant.findMany({
        where,
        skip,
        take: parseInt(String(limit)),
        orderBy: { avgRating: 'desc' },
        include: { menuCategories: { include: { items: true } } },
      }),
      prisma.restaurant.count({ where }),
    ]);

    res.json({ restaurants, total, page: parseInt(String(page)), totalPages: Math.ceil(total / parseInt(String(limit))) });
  } catch (error: any) {
    console.error('getRestaurants error:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch restaurants' });
  }
};

// GET /api/restaurants/nearby — haversine distance
export const getNearbyRestaurants = async (req: AuthRequest, res: Response) => {
  try {
    const { lat, lng, radius = '5' } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({ error: 'lat and lng query params required' });
    }

    const userLat = parseFloat(String(lat));
    const userLng = parseFloat(String(lng));
    const maxRadius = parseFloat(String(radius));

    const allRestaurants = await prisma.restaurant.findMany({
      where: { isActive: true, isVerified: true, isOpen: true },
    });

    // Haversine formula
    const toRad = (deg: number) => (deg * Math.PI) / 180;
    const haversine = (lat1: number, lng1: number, lat2: number, lng2: number) => {
      const R = 6371; // Earth's radius in km
      const dLat = toRad(lat2 - lat1);
      const dLng = toRad(lng2 - lng1);
      const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
      return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    };

    const nearby = allRestaurants
      .map((r) => ({ ...r, distance: haversine(userLat, userLng, r.lat, r.lng) }))
      .filter((r) => r.distance <= maxRadius)
      .sort((a, b) => a.distance - b.distance);

    res.json({ restaurants: nearby });
  } catch (error: any) {
    console.error('getNearbyRestaurants error:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch nearby restaurants' });
  }
};

// GET /api/restaurants/search?q= — full-text search (Prisma contains fallback)
export const searchRestaurants = async (req: AuthRequest, res: Response) => {
  try {
    const { q } = req.query;
    if (!q) return res.status(400).json({ error: 'Search query "q" is required' });

    const query = String(q);

    const restaurants = await prisma.restaurant.findMany({
      where: {
        isActive: true,
        isVerified: true,
        OR: [
          { name: { contains: query, mode: 'insensitive' } },
          { description: { contains: query, mode: 'insensitive' } },
          { cuisine: { has: query } },
          { city: { contains: query, mode: 'insensitive' } },
        ],
      },
      take: 20,
      orderBy: { avgRating: 'desc' },
    });

    res.json({ restaurants, total: restaurants.length });
  } catch (error: any) {
    console.error('searchRestaurants error:', error);
    res.status(500).json({ error: error.message || 'Search failed' });
  }
};

// GET /api/restaurants/:id — single restaurant detail
export const getRestaurantById = async (req: AuthRequest, res: Response) => {
  try {
    const restaurant = await prisma.restaurant.findUnique({
      where: { id: req.params.id },
      include: {
        menuCategories: {
          where: { isActive: true },
          orderBy: { sortOrder: 'asc' },
          include: {
            items: { orderBy: { sortOrder: 'asc' }, include: { addons: true } },
          },
        },
      },
    });

    if (!restaurant) return res.status(404).json({ error: 'Restaurant not found' });
    res.json(restaurant);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// GET /api/restaurants/:id/menu — full menu
export const getRestaurantMenu = async (req: AuthRequest, res: Response) => {
  try {
    const categories = await prisma.menuCategory.findMany({
      where: { restaurantId: req.params.id, isActive: true },
      orderBy: { sortOrder: 'asc' },
      include: {
        items: {
          where: { isAvailable: true },
          orderBy: { sortOrder: 'asc' },
          include: { addons: true },
        },
      },
    });

    res.json({ categories });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// --- Restaurant Owner routes ---

// GET /api/restaurants/me — own restaurant profile
export const getMyRestaurant = async (req: AuthRequest, res: Response) => {
  try {
    const restaurant = await prisma.restaurant.findFirst({
      where: { ownerId: req.user!.userId },
      include: { menuCategories: { include: { items: true } } },
    });
    if (!restaurant) return res.status(404).json({ error: 'Restaurant not found for this owner' });
    res.json(restaurant);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// POST /api/restaurants/register
export const registerRestaurant = async (req: AuthRequest, res: Response) => {
  try {
    const { name, description, phone, email, cuisine, address, city, state, pincode, lat, lng } = req.body;
    const restaurant = await prisma.restaurant.create({
      data: { ownerId: req.user!.userId, name, description, phone, email, cuisine, address, city, state, pincode, lat: parseFloat(lat), lng: parseFloat(lng), openingHours: {} },
    });
    res.status(201).json(restaurant);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// PUT /api/restaurants/me — update info
export const updateMyRestaurant = async (req: AuthRequest, res: Response) => {
  try {
    const restaurant = await prisma.restaurant.findFirst({ where: { ownerId: req.user!.userId } });
    if (!restaurant) return res.status(404).json({ error: 'Restaurant not found' });

    const updated = await prisma.restaurant.update({
      where: { id: restaurant.id },
      data: req.body,
    });
    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// POST /api/restaurants/me/hours
export const setHours = async (req: AuthRequest, res: Response) => {
  try {
    const restaurant = await prisma.restaurant.findFirst({ where: { ownerId: req.user!.userId } });
    if (!restaurant) return res.status(404).json({ error: 'Restaurant not found' });

    const updated = await prisma.restaurant.update({
      where: { id: restaurant.id },
      data: { openingHours: req.body.hours },
    });
    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// PUT /api/restaurants/me/status — toggle open/closed
export const toggleStatus = async (req: AuthRequest, res: Response) => {
  try {
    const restaurant = await prisma.restaurant.findFirst({ where: { ownerId: req.user!.userId } });
    if (!restaurant) return res.status(404).json({ error: 'Restaurant not found' });

    const updated = await prisma.restaurant.update({
      where: { id: restaurant.id },
      data: { isOpen: !restaurant.isOpen },
    });
    res.json({ isOpen: updated.isOpen });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Menu management
export const getMyMenu = async (req: AuthRequest, res: Response) => {
  try {
    const restaurant = await prisma.restaurant.findFirst({ where: { ownerId: req.user!.userId } });
    if (!restaurant) return res.status(404).json({ error: 'Restaurant not found' });
    const categories = await prisma.menuCategory.findMany({
      where: { restaurantId: restaurant.id },
      orderBy: { sortOrder: 'asc' },
      include: { items: { orderBy: { sortOrder: 'asc' }, include: { addons: true } } },
    });
    res.json({ categories });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createCategory = async (req: AuthRequest, res: Response) => {
  try {
    const restaurant = await prisma.restaurant.findFirst({ where: { ownerId: req.user!.userId } });
    if (!restaurant) return res.status(404).json({ error: 'Restaurant not found' });
    const category = await prisma.menuCategory.create({
      data: { restaurantId: restaurant.id, name: req.body.name, description: req.body.description, sortOrder: req.body.sortOrder || 0 },
    });
    res.status(201).json(category);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const createMenuItem = async (req: AuthRequest, res: Response) => {
  try {
    const { categoryId, name, description, price, image, isVeg, preparationTime, tags } = req.body;
    const item = await prisma.menuItem.create({
      data: { categoryId, name, description, price: parseFloat(price), image, isVeg, preparationTime: parseInt(preparationTime) || 15, tags: tags || [] },
    });
    res.status(201).json(item);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
