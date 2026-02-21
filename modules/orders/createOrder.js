import Order from './order.model.js';
import { orderSchema } from './order.validation.js';
import { nanoid } from 'nanoid';
// import Stripe if you want to integrate real payment
// import Stripe from 'stripe';
// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createOrder = async (req, res) => {
  try {
    const { error, value } = orderSchema.validate(req.body);
    if (error) return res.status(400).json({ success: false, message: error.details[0].message });

    // Default order status
    value.status = 'Pending';

    // Generate orderKey
    value.orderKey = nanoid(10);

    if (value.paymentMethod === 'COD') {
      value.paymentStatus = 'Pending';
    } else if (value.paymentMethod === 'CARD') {
      // Placeholder for Stripe payment
      // 1. Create PaymentIntent
      // const paymentIntent = await stripe.paymentIntents.create({
      //   amount: Math.round(value.totalAmount * 100), // amount in cents
      //   currency: 'usd',
      //   payment_method_types: ['card'],
      // });
      // value.stripePaymentIntentId = paymentIntent.id;
      // For demo, mark as Paid
      value.paymentStatus = 'Paid';
    }

    const order = await Order.create(value);

    res.status(201).json({
      success: true,
      orderKey: order.orderKey,
      order,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};