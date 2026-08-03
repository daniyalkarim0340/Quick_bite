import express, { urlencoded } from "express";
import cors from "cors";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import cookieParser from "cookie-parser";
import { customError } from "./middlewares/customError.js";
import authRouter from "./routes/authRoute.js";
import './events/index.js';
import passport from "passport";
import ProductRoute from "./routes/productRoute.js";
import subscribeRoute from "./routes/email.route.js";
import offerrouter from "./routes/offer.route.js";
import postalrouter from "./routes/postalRoute.js";
import Imagerouter from "./routes/user.profile.route.js";
import { adminroute } from "./routes/adminRoute.js";
import userRouter from "./routes/users.js";
import categoryRouter from "./routes/categoryRoute.js";
import { OrderRouter } from "./routes/orderRoute.js";
import currencyRouter from "./routes/currencyRoute.js";
import reviewrouter from "./routes/review.route.js";
import paymentroute from "./routes/paymentroute.js";
import protectroute from "./routes/partner.route.js";
import riderpartner from "./routes/rider.route.js";
import productReviewRoute from "./routes/productReviewRoute.js";
import Airouter from "./routes/ai.route.js";
import locationRoutes from "./routes/locationRoutes.js";

dotenv.config();

const app = express();

// ─────────────────────────────────────────────
// CORS Configuration
// ─────────────────────────────────────────────
const allowedOrigins = ['http://localhost:5173', 'https://karakorameats.vercel.app'];

const corsOptions = (req, cb) => {
  const origin = req.header('Origin');
  const options = {
    origin: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization']
  };
  if (!origin) return cb(null, options);
  if (allowedOrigins.includes(origin)) return cb(null, options);
  return cb(null, { origin: false });
};

// ─────────────────────────────────────────────
// Rate Limiter Factory (DRY helper)
// ─────────────────────────────────────────────
// const createLimiter = (windowMinutes, max, message) =>
//   rateLimit({
//     windowMs: windowMinutes * 60 * 1000,
//     max,
//     standardHeaders: true,
//     legacyHeaders: false,
//     handler: (req, res) =>
//       res.status(429).json({ message: message || 'Too many requests, please try again later.' })
//   });

// ─────────────────────────────────────────────
// 1. GLOBAL Limiter (last line of defense)
//    All routes: 100 requests / 15 min
// ─────────────────────────────────────────────
// const globalLimiter = createLimiter(15, 30000);

// // ─────────────────────────────────────────────
// // 2. AUTH Limiter — 🔴 CRITICAL
// //    Login/Register/Forgot Password
// //    Tight: 10 requests / 15 min
// //    Prevents brute force & credential stuffing
// // ─────────────────────────────────────────────
// const authLimiter = createLimiter(
//   15,
//   10,
//   'Too many auth attempts. Please wait 15 minutes before trying again.'
// );

// // ─────────────────────────────────────────────
// // 3. PAYMENT Limiter — 🔴 CRITICAL
// //    5 requests / 10 min per IP
// //    Prevents fraudulent payment flooding
// // ─────────────────────────────────────────────
// const paymentLimiter = createLimiter(
//   10,
//   5,
//   'Too many payment attempts. Please wait before retrying.'
// );

// // ─────────────────────────────────────────────
// // 4. ORDER Limiter — 🟠 HIGH
// //    20 orders / 15 min
// //    Prevents order spamming / fake orders
// // ─────────────────────────────────────────────
// const orderLimiter = createLimiter(
//   15,
//   20,
//   'Too many order requests. Please slow down.'
// );

// // ─────────────────────────────────────────────
// // 5. REVIEW Limiter — 🟠 HIGH
// //    15 reviews / 15 min
// //    Prevents fake review flooding
// // ─────────────────────────────────────────────
// const reviewLimiter = createLimiter(
//   15,
//   15,
//   'Too many review submissions. Please wait before submitting again.'
// );

// // ─────────────────────────────────────────────
// // 6. EMAIL / SUBSCRIBE Limiter — 🟠 HIGH
// //    5 requests / 60 min
// //    Prevents email spam abuse
// // ─────────────────────────────────────────────
// const emailLimiter = createLimiter(
//   60,
//   5,
//   'Too many email requests. Please try again after an hour.'
// );

// // ─────────────────────────────────────────────
// // 7. USER PROFILE Limiter — 🟡 MEDIUM
// //    30 requests / 15 min
// //    Upload/update profile actions
// // ─────────────────────────────────────────────
// const userProfileLimiter = createLimiter(
//   15,
//   30,
//   'Too many profile update requests.'
// );

// // ─────────────────────────────────────────────
// // 8. ADMIN Limiter — 🟡 MEDIUM
// //    60 requests / 15 min
// //    Higher limit — trusted users, but still protected
// // ─────────────────────────────────────────────
// const adminLimiter = createLimiter(
//   15,
//   60,
//   'Too many admin requests. Please slow down.'
// );

// // ─────────────────────────────────────────────
// // 9. READ / PUBLIC Data — 🟢 LOW RISK
// //    Products, Categories, Offers, Currency, Postal
// //    200 requests / 15 min (browsing-heavy routes)
// // ─────────────────────────────────────────────
// const publicReadLimiter = createLimiter(
//   15,
//   200,
//   'Too many requests. Please try again shortly.'
// );

// // ─────────────────────────────────────────────
// // Middleware Setup
// // ─────────────────────────────────────────────
app.use(express.json());
app.use(urlencoded({ extended: true }));
app.use(cors(corsOptions));
// app.use(globalLimiter);          // ← Global safety net (applied to ALL routes)
app.use(cookieParser());
app.use(passport.initialize());

// ─────────────────────────────────────────────
// Routes with their specific limiters
// ─────────────────────────────────────────────
app.use('/api/auth', authRouter);
app.use('/api/payment', paymentroute);
app.use('/api/orders', OrderRouter);
app.use('/api/review', reviewrouter);
app.use('/api/email', subscribeRoute);
app.use('/api/user', Imagerouter);
app.use('/api/users', userRouter);
app.use('/api/admin', adminroute);
app.use('/api/products', ProductRoute);
app.use('/api/categories', categoryRouter);
app.use('/api/offers', offerrouter);
app.use('/api/currency', currencyRouter);
app.use('/api/postal', postalrouter);
app.use("/api/partner", protectroute);
app.use("/api/rider",riderpartner)
app.use("/api/productreviews", productReviewRoute);
app.use("/api/ai", Airouter);
app.use('/api/location', locationRoutes);
// Error handling
app.use(customError);

export { app };