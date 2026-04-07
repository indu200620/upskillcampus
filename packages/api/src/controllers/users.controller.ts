import { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middleware/auth.middleware';

const prisma = new PrismaClient();

// GET /api/users/me
export const getProfile = async (req: AuthRequest, res: Response) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.userId },
      include: { addresses: true, wallet: true },
    });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// PUT /api/users/me
export const updateProfile = async (req: AuthRequest, res: Response) => {
  try {
    const { name, email, avatar } = req.body;
    const user = await prisma.user.update({
      where: { id: req.user!.userId },
      data: { name, email, avatar },
    });
    res.json(user);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// POST /api/users/me/avatar
export const uploadAvatar = async (req: AuthRequest, res: Response) => {
  try {
    // In production, this would upload to S3 and return the URL
    const avatarUrl = req.body.avatarUrl || 'https://placeholder.com/avatar.jpg';
    const user = await prisma.user.update({
      where: { id: req.user!.userId },
      data: { avatar: avatarUrl },
    });
    res.json({ avatar: user.avatar });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// GET /api/users/me/addresses
export const getAddresses = async (req: AuthRequest, res: Response) => {
  try {
    const addresses = await prisma.address.findMany({ where: { userId: req.user!.userId } });
    res.json({ addresses });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// POST /api/users/me/addresses
export const addAddress = async (req: AuthRequest, res: Response) => {
  try {
    const { label, line1, line2, city, state, pincode, lat, lng, isDefault } = req.body;
    if (isDefault) {
      await prisma.address.updateMany({ where: { userId: req.user!.userId }, data: { isDefault: false } });
    }
    const address = await prisma.address.create({
      data: { userId: req.user!.userId, label, line1, line2, city, state, pincode, lat, lng, isDefault: isDefault || false },
    });
    res.status(201).json(address);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// PUT /api/users/me/addresses/:id
export const updateAddress = async (req: AuthRequest, res: Response) => {
  try {
    const address = await prisma.address.update({
      where: { id: req.params.id },
      data: req.body,
    });
    res.json(address);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE /api/users/me/addresses/:id
export const deleteAddress = async (req: AuthRequest, res: Response) => {
  try {
    await prisma.address.delete({ where: { id: req.params.id } });
    res.json({ message: 'Address deleted' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
