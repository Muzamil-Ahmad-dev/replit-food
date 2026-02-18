 import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';

import authRoutes from './modules/auth/auth.route.js';
import menuRoutes from './modules/menu/index.js';
import categoryRoutes from './modules/categories/index.js';
import contactModule from './modules/contact/index.js';
import paymentsModule from "./modules/payments/index.js";
import orderRoutes from './modules/orders/order.route.js';

import errorHandler from './middlewares/error.middleware.js';
import ApiError from './utils/ApiError.js';

dotenv.config();

const app = express();

// ------------------- MIDDLEWARES -------------------

// Security headers
app.use(helmet());

// CORS for multiple frontends (production-ready)
const allowedOrigins = [process.env.CLIENT_URL, process.env.ADMIN_URL];
app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true); // Postman / server requests
    if (allowedOrigins.includes(origin)) return callback(null, true);
    callback(new Error(`CORS policy: Origin ${origin} not allowed`));
  },
  credentials: true, // Required for cookies
}));

// Logging
app.use(morgan(process.env.NODE_ENV === 'development' ? 'dev' : 'combined'));

// Body parser
app.use(express.json({ limit: '10kb' }));

// Cookie parser (needed for refresh tokens)
app.use(cookieParser());

// ------------------- HEALTH CHECK -------------------
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'OK',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// ------------------- ROUTES -------------------
app.use('/api/auth', authRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/categories', categoryRoutes);
contactModule(app);
paymentsModule(app);
app.use('/api/orders', orderRoutes);

// ------------------- 404 HANDLER -------------------
app.use((req, res, next) => {
  next(new ApiError(404, `Route not found: ${req.originalUrl}`));
});

// ------------------- GLOBAL ERROR HANDLER -------------------
app.use(errorHandler);

// ------------------- ADDITIONAL SECURITY NOTE -------------------
// Ensure cookies are sent securely in production
// If using HTTPS in production, set secure: true for cookies
// e.g., in auth.controller.js when setting refreshToken cookie

export default app;
