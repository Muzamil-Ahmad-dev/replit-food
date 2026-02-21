 import Order from './order.model.js';
import { orderSchema } from './order.validation.js';
import { nanoid } from 'nanoid';

/* ================= CREATE ORDER ================= */
export const createOrder = async (req, res) => {
  try {
    // Validate request
    const { error, value } = orderSchema.validate(req.body);
    if (error) return res.status(400).json({ success: false, message: error.details[0].message });

    // Default paymentStatus based on paymentMethod
    if (value.paymentMethod === 'COD') {
      value.paymentStatus = 'Pending';
    } else if (value.paymentMethod === 'CARD') {
      // Here you can integrate Stripe PaymentIntent before marking as Paid
      value.paymentStatus = 'Paid';
    }

    // Default order status
    value.status = 'Pending';

    // Generate random orderKey
    value.orderKey = nanoid(10);

    const order = await Order.create(value);

    // Return orderKey for user to track
    res.status(201).json({
      success: true,
      orderKey: order.orderKey,
      order,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ================= GET ALL ORDERS ================= */
export const getOrders = async (req, res) => {
  try {
    const isAdmin = req.query.admin === 'true'; // query param to distinguish admin
    const filter = isAdmin ? {} : { orderKey: req.query.orderKey }; // user filter by orderKey

    const orders = await Order.find(filter)
      .populate('items.menuItem', 'name price')
      .sort({ createdAt: -1 });

    // Hide status & paymentStatus for users
    const responseOrders = orders.map(order => {
      if (!isAdmin) {
        const o = order.toObject();
        delete o.status;
        delete o.paymentStatus;
        return o;
      }
      return order;
    });

    res.json({ success: true, orders: responseOrders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ================= GET ORDER BY ID (ADMIN) ================= */
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.menuItem', 'name price');
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ================= GET ORDER BY ORDER KEY (USER) ================= */
export const getOrderByKey = async (req, res) => {
  try {
    const { orderKey } = req.params;

    const order = await Order.findOne({ orderKey }).populate('items.menuItem', 'name price');
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    // Hide admin fields
    const responseOrder = order.toObject();
    delete responseOrder.status;
    delete responseOrder.paymentStatus;

    res.json({ success: true, order: responseOrder });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ================= UPDATE ORDER (ADMIN) ================= */
export const updateOrderStatus = async (req, res) => {
  try {
    const { status, paymentStatus } = req.body;

    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    if (status) order.status = status;
    if (paymentStatus) order.paymentStatus = paymentStatus;

    await order.save();
    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/* ================= DELETE ORDER (ADMIN) ================= */
export const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    res.json({ success: true, message: 'Order deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};