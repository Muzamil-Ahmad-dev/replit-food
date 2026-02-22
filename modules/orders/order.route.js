 // backend/modules/orders/order.routes.js
import express from 'express';
import {
  createOrder,
  getOrders,
  getOrderById,
  getOrderByKey,
  updateOrder,
  deleteOrder,
} from './order.controller.js';

const router = express.Router();

/* ======================================================
   PUBLIC ORDER ROUTES (NO AUTH – PORTFOLIO DEMO)
====================================================== */

// Create order (COD or CARD)
router.post('/', createOrder);

// Get all orders (for demo/admin view)
router.get('/', getOrders);

// Track order using orderKey
router.get('/track/:orderKey', getOrderByKey);

// Get single order by Mongo ID
router.get('/:id', getOrderById);

// Update order (status / paymentStatus)
router.put('/:id', updateOrder);

// Delete order
router.delete('/:id', deleteOrder);

export default router;