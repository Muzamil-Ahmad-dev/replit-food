 // backend/modules/orders/order.model.js
import mongoose from 'mongoose';
import { nanoid } from 'nanoid';

const { Schema } = mongoose;

const orderSchema = new Schema(
  {
    orderKey: { type: String, default: () => nanoid(10), unique: true }, // unique tracking key

    items: [
      {
        menuItem: { type: Schema.Types.ObjectId, ref: 'Menu', required: true },
        quantity: { type: Number, required: true, min: 1 },
        price: { type: Number, required: true },
      },
    ],

    totalAmount: { type: Number, required: true },

    paymentMethod: { type: String, enum: ['COD', 'CARD'], required: true }, // required

    paymentStatus: {
      type: String,
      enum: ['Pending', 'Paid', 'Failed'],
      default: 'Pending', // for COD, will update for CARD after payment
    },

    status: {
      type: String,
      enum: ['Pending', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'],
      default: 'Pending',
    },

    deliveryAddress: { type: String, required: true },
    contactNumber: { type: String, required: true },

    stripePaymentIntentId: { type: String }, // optional for Stripe CARD
  },
  { timestamps: true }
);

export default mongoose.model('Order', orderSchema);