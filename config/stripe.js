 // backend/config/stripe.js
import Stripe from "stripe";
import dotenv from "dotenv";

dotenv.config(); // ensures env variables are loaded

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("STRIPE_SECRET_KEY is missing in your .env file");
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2023-08-16", // latest API version
});

export default stripe;