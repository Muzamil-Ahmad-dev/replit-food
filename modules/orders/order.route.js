 import express from 'express';
import {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder,
  getOrderByKey,
} from './order.controller.js';

const router = express.Router();

/* ================= USER ROUTES ================= */

// USER → Place Order (public)
router.post('/', createOrder);

// USER → Track own order by orderKey (public)
router.get('/track/:orderKey', getOrderByKey);

/* ================= ADMIN ROUTES ================= */

// ADMIN → Get all orders (use query param ?admin=true)
router.get('/', getOrders);

// ADMIN → Get single order by ID
router.get('/:id', getOrderById);

// ADMIN → Update order (status/payment)
router.put('/:id', updateOrderStatus);

// ADMIN → Delete order
router.delete('/:id', deleteOrder);

export default router;