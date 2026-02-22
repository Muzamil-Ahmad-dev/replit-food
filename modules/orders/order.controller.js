 import Order from './order.model.js';
import { orderSchema } from './order.validation.js';
import { nanoid } from 'nanoid';

/* ======================================================
   CREATE ORDER (PUBLIC)
   - COD  → direct order creation
   - CARD → payment already completed on frontend
====================================================== */
export const createOrder = async (req, res) => {
  try {
    const { error, value } = orderSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }

    value.orderKey = nanoid(10);
    value.status = 'Pending';

    /* -------- PAYMENT LOGIC -------- */
    if (value.paymentMethod === 'COD') {
      value.paymentStatus = 'Pending';
      value.stripePaymentIntentId = null;
    }

    if (value.paymentMethod === 'CARD') {
      if (!value.stripePaymentIntentId) {
        return res.status(400).json({
          success: false,
          message: 'stripePaymentIntentId is required for CARD payment',
        });
      }

      // Stripe payment already confirmed in frontend (test mode)
      value.paymentStatus = 'Paid';
    }

    const order = await Order.create(value);

    return res.status(201).json({
      success: true,
      message: 'Order created successfully',
      orderKey: order.orderKey,
      order,
    });
  } catch (err) {
    console.error('CREATE_ORDER_ERROR:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to create order',
      error: err.message,
    });
  }
};

/* ======================================================
   GET ALL ORDERS (PUBLIC)
====================================================== */
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('items.menuItem', 'name price')
      .sort({ createdAt: -1 });

    res.json({ success: true, orders });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch orders',
      error: err.message,
    });
  }
};

/* ======================================================
   GET ORDER BY ID (PUBLIC)
====================================================== */
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate(
      'items.menuItem',
      'name price'
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch order',
      error: err.message,
    });
  }
};

/* ======================================================
   TRACK ORDER BY ORDER KEY (PUBLIC)
====================================================== */
export const getOrderByKey = async (req, res) => {
  try {
    const order = await Order.findOne({ orderKey: req.params.orderKey })
      .populate('items.menuItem', 'name price');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to track order',
      error: err.message,
    });
  }
};

/* ======================================================
   UPDATE ORDER (STATUS / PAYMENT) – PUBLIC
====================================================== */
export const updateOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    res.json({
      success: true,
      message: 'Order updated successfully',
      order,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to update order',
      error: err.message,
    });
  }
};

/* ======================================================
   DELETE ORDER – PUBLIC
====================================================== */
export const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    res.json({
      success: true,
      message: 'Order deleted successfully',
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete order',
      error: err.message,
    });
  }
};