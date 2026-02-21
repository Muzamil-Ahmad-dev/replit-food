 import express from 'express';
import { codPayment, stripePayment } from './payments.controller.js';

const router = express.Router();

router.post('/cod', codPayment);
router.post('/stripe', stripePayment);

export default router;