 // backend/modules/payments/payments.controller.js
import stripe from "../../config/stripe.js";

// COD Payment
export const codPayment = async (req, res) => {
  try {
    const { orderId } = req.body;
    if (!orderId)
      return res.status(400).json({ message: 'Order ID is required' });

    res.json({ message: 'COD confirmed', orderId });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Stripe Payment Intent
export const stripePayment = async (req, res) => {
  try {
    const { amount } = req.body;
    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount <= 0)
      return res.status(400).json({ message: 'Valid amount required' });

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(numericAmount * 100), // ₹ → paise
      currency: 'inr',
      automatic_payment_methods: { enabled: true },
    });

    // ⚡ Return clientSecret directly for frontend
    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};