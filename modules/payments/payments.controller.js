 import stripe from '../../config/stripe.js';

/* ================= COD PAYMENT (PUBLIC) ================= */
export const codPayment = async (req, res) => {
  try {
    const { orderKey } = req.body;

    if (!orderKey) {
      return res.status(400).json({
        success: false,
        message: 'orderKey is required for COD confirmation',
      });
    }

    return res.json({
      success: true,
      message: 'COD selected. Payment will be collected on delivery.',
      orderKey,
    });
  } catch (error) {
    console.error('COD_PAYMENT_ERROR:', error);
    res.status(500).json({
      success: false,
      message: 'COD payment failed',
      error: error.message,
    });
  }
};

/* ================= STRIPE PAYMENT INTENT (PUBLIC) ================= */
export const stripePayment = async (req, res) => {
  try {
    const { amount } = req.body;

    // Validate amount
    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Valid amount is required',
      });
    }

    // Log for debugging
    console.log('Creating Stripe PaymentIntent for amount:', numericAmount);

    // Create PaymentIntent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(numericAmount * 100), // INR → paise
      currency: 'inr',
      automatic_payment_methods: { enabled: true },
      metadata: {
        demo: 'FoodEx Portfolio Demo',
      },
    });

    console.log('Stripe PaymentIntent created:', paymentIntent.id);

    return res.json({
      success: true,
      message: 'PaymentIntent created successfully',
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    });
  } catch (error) {
    console.error('STRIPE_PAYMENT_ERROR:', error);

    // More detailed error for debugging
    const statusCode = error?.statusCode || 500;

    return res.status(statusCode).json({
      success: false,
      message: 'Stripe payment initialization failed',
      error: error.message,
      raw: error.raw, // optional raw Stripe error
    });
  }
};