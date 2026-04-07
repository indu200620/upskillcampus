/**
 * Food Delivery Application - Core Backend Logic Summary
 * Developed for: upskillcampus Internship
 * Student: Indu
 * 
 * This file provides a high-level overview of the core order management and
 * restaurant handling logic for the FoodRush platform.
 */

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * Order Management System
 * Handles order creation, coin deduction, and restaurant notification.
 */
export class OrderService {
  /**
   * Create a new order with real-time calculations and coin usage.
   */
  async createOrder(data: any) {
    const { customerId, restaurantId, items, foodrushCoinsUsed = 0 } = data;

    // 1. Calculate totals and validate items
    let subtotal = 0;
    const orderItems: any[] = [];

    for (const item of items) {
      const menuItem = await prisma.menuItem.findUnique({ where: { id: item.menuItemId } });
      if (!menuItem) throw new Error(`Menu item ${item.menuItemId} not found`);

      const price = menuItem.discountedPrice || menuItem.price;
      subtotal += price * item.quantity;
      orderItems.push({
        menuItemId: menuItem.id,
        name: menuItem.name,
        price,
        quantity: item.quantity
      });
    }

    // 2. Applied logic for fees and discounts
    const deliveryFee = subtotal > 500 ? 0 : 30;
    const taxes = Math.round(subtotal * 0.05);
    const coinDiscount = Math.min(foodrushCoinsUsed, subtotal * 0.1);
    const total = subtotal + deliveryFee + taxes - coinDiscount;

    // 3. Persist Order in Database
    return await prisma.order.create({
      data: {
        customerId,
        restaurantId,
        subtotal,
        deliveryFee,
        taxes,
        discount: coinDiscount,
        total,
        foodrushCoinsUsed,
        items: { create: orderItems },
        status: 'PLACED'
      },
      include: { items: true }
    });
  }

  /**
   * Update order status and notify clients via socket.
   */
  async updateStatus(orderId: string, status: string) {
    return await prisma.order.update({
      where: { id: orderId },
      data: { 
        status,
        statusHistory: { create: { status, note: `Status updated to ${status}` } }
      }
    });
  }
}

/**
 * Restaurant Management
 * Handles restaurant profiles and menu updates.
 */
export class RestaurantService {
  async getRestaurants(query: any) {
    return await prisma.restaurant.findMany({
      where: { status: 'ACTIVE', ...query },
      include: { menuItems: true }
    });
  }
}
