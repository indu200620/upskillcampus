import { Request, Response } from 'express';
import { redis } from '../config/redis';
import { sendSMSOTP } from '../services/sms.service';
import { PrismaClient } from '@prisma/client';
import jwt from 'jsonwebtoken';

const prisma = new PrismaClient();

export const sendOtp = async (req: Request, res: Response) => {
  const { phone } = req.body;
  if (!phone) return res.status(400).json({ error: 'Phone number required' });

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  await redis.set(`otp:${phone}`, otp, 'EX', 300); // 5 minutes TTL
  
  await sendSMSOTP(phone, otp);
  
  res.json({ message: 'OTP sent', expiresIn: 300 });
};

export const verifyOtp = async (req: Request, res: Response) => {
  const { phone, otp } = req.body;
  
  const savedOtp = await redis.get(`otp:${phone}`);
  if (!savedOtp || savedOtp !== otp) {
    return res.status(401).json({ error: 'Invalid or expired OTP' });
  }

  await redis.del(`otp:${phone}`);

  let user = await prisma.user.findUnique({ where: { phone } });
  
  if (!user) {
    // Return temp token for registration completion
    const tempToken = jwt.sign({ phone }, process.env.JWT_SECRET || 'secret', { expiresIn: '15m' });
    return res.json({ isNewUser: true, tempToken });
  }

  const accessToken = jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '15m' });
  const refreshToken = jwt.sign({ userId: user.id }, process.env.JWT_REFRESH_SECRET || 'refresh-secret', { expiresIn: '30d' });

  res.json({ accessToken, refreshToken, user });
};

// Also: register, login, refresh, logout
