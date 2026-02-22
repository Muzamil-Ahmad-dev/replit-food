 import Order from './order.model.js';
import { orderSchema } from './order.validation.js';
import { nanoid } from 'nanoid';

export const createOrder = async (req, res) => {
  try {
    const { error, value } = orderSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }

    // Generate public tracking key
    value.orderKey = nanoid(10);
    value.status = 'Pending';

    /* ================= PAYMENT ================= */
    if (value.paymentMethod === 'COD') {
      value.paymentStatus = 'Pending';
      value.stripePaymentIntentId = null;
    }

    if (value.paymentMethod === 'CARD') {
      if (!value.stripePaymentIntentId) {
        return res.status(400).json({
          success: false,
          message: 'stripePaymentIntentId is required for CARD payments',
        });
      }

      // Payment already confirmed on frontend
      value.paymentStatus = 'Paid';
    }

    const order = await Order.create(value);

    return res.status(201).json({
      success: true,
      message: 'Order created successfully',
      orderKey: order.orderKey,
      order,
    });
  } catch (error) {
    console.error('ORDER_CREATE_ERROR:', error);

    return res.status(500).json({
      success: false,
      message: 'Order creation failed',
      error: error.message,
    });
  }
};