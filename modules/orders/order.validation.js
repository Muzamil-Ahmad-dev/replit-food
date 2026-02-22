 import Joi from 'joi';

export const orderSchema = Joi.object({
  /* ================= ITEMS ================= */
  items: Joi.array()
    .min(1)
    .items(
      Joi.object({
        menuItem: Joi.string()
          .required()
          .messages({
            'any.required': 'menuItem is required',
          }),

        quantity: Joi.number()
          .integer()
          .min(1)
          .required()
          .messages({
            'number.min': 'quantity must be at least 1',
          }),

        price: Joi.number()
          .min(0)
          .required()
          .messages({
            'number.min': 'price must be greater than or equal to 0',
          }),
      })
    )
    .required()
    .messages({
      'array.min': 'At least one item is required',
    }),

  /* ================= USER INFO ================= */
  deliveryAddress: Joi.string()
    .trim()
    .required()
    .messages({
      'any.required': 'deliveryAddress is required',
    }),

  contactNumber: Joi.string()
    .trim()
    .required()
    .messages({
      'any.required': 'contactNumber is required',
    }),

  /* ================= PAYMENT ================= */
  paymentMethod: Joi.string()
    .valid('COD', 'CARD')
    .required(),

  stripePaymentIntentId: Joi.when('paymentMethod', {
    is: 'CARD',
    then: Joi.string()
      .required()
      .messages({
        'any.required':
          'stripePaymentIntentId is required for CARD payment',
      }),
    otherwise: Joi.forbidden(),
  }),

  /* ================= OPTIONAL (SYSTEM CONTROLLED) ================= */
  paymentStatus: Joi.string()
    .valid('Pending', 'Paid', 'Failed')
    .optional(),

  status: Joi.string()
    .valid(
      'Pending',
      'Preparing',
      'Out for Delivery',
      'Delivered',
      'Cancelled'
    )
    .optional(),
});