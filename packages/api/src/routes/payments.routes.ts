import { Router } from 'express';
import { razorpayWebhook } from '../controllers/payments.controller';

const router = Router();

router.post('/webhook', razorpayWebhook);

export const paymentsRouter = router;
