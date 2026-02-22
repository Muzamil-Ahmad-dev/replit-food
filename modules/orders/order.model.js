 // backend/modules/orders/order.model.js
import mongoose from 'mongoose';
import { nanoid } from 'nanoid';

const { Schema } = mongoose;

/* ================= ITEM SUB-SCHEMA ================= */
const orderItemSchema = new Schema(
  {
    menuItem: {
      type: Schema.Types.ObjectId,
      ref: 'Menu',
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: false }
);

/* ================= MAIN ORDER SCHEMA ================= */
const orderSchema = new Schema(
  {
    orderKey: {
      type: String,
      unique: true,
      default: () => nanoid(10),
      index: true,
    },

    items: {
      type: [orderItemSchema],
      required: true,
      validate: v => v.length > 0,
    },

    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    paymentMethod: {
      type: String,
      enum: ['COD', 'CARD'],
      required: true,
    },

    paymentStatus: {
      type: String,
      enum: ['Pending', 'Paid', 'Failed'],
      default: 'Pending',
    },

    status: {
      type: String,
      enum: [
        'Pending',
        'Preparing',
        'Out for Delivery',
        'Delivered',
        'Cancelled',
      ],
      default: 'Pending',
    },

    deliveryAddress: {
      type: String,
      required: true,
      trim: true,
    },

    contactNumber: {
      type: String,
      required: true,
      trim: true,
    },

    stripePaymentIntentId: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

/* ================= AUTO CALCULATE TOTAL (PRO LEVEL) ================= */
orderSchema.pre('validate', function (next) {
  if (this.items && this.items.length > 0) {
    const calculatedTotal = this.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    this.totalAmount = calculatedTotal;
  }
  next();
});

export default mongoose.model('Order', orderSchema);