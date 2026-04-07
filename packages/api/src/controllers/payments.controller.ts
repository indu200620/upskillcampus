import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import crypto from 'crypto';

const prisma = new PrismaClient();

// POST /api/payments/webhook — Razorpay webhook handler
export const razorpayWebhook = async (req: Request, res: Response) => {
  try {
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET || '';

    // Verify Razorpay signature
    const shasum = crypto.createHmac('sha256', secret);
    shasum.update(JSON.stringify(req.body));
    const digest = shasum.digest('hex');

    const razorpaySignature = req.headers['x-razorpay-signature'] as string;

    if (digest !== razorpaySignature) {
      return res.status(400).json({ error: 'Invalid webhook signature' });
    }

    const event = req.body.event;
    const payload = req.body.payload;

    if (event === 'payment.captured') {
      const paymentEntity = payload.payment.entity;
      const orderId = paymentEntity.notes?.orderId;

      if (orderId) {
        await prisma.order.update({
          where: { id: orderId },
          data: {
            paymentStatus: 'PAID',
            paymentId: paymentEntity.id,
            status: 'CONFIRMED',
            statusHistory: {
              create: { status: 'CONFIRMED', note: 'Payment captured via Razorpay' },
            },
          },
        });
      }
    }

    if (event === 'payment.failed') {
      const paymentEntity = payload.payment.entity;
      const orderId = paymentEntity.notes?.orderId;

      if (orderId) {
        await prisma.order.update({
          where: { id: orderId },
          data: { paymentStatus: 'FAILED' },
        });
      }
    }

    res.json({ status: 'ok' });
  } catch (error: any) {
    console.error('Razorpay webhook error:', error);
    res.status(500).json({ error: error.message });
  }
};
