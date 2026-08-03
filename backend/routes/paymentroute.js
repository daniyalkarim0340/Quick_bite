import express from "express";

import { authMiddleware } from "../middlewares/authmiddleware.js";
import { processPayment, stripeWebhook } from "../controller/payment.contollar.js";
const paymentroute = express.Router();

paymentroute.post("/process", authMiddleware, processPayment);

paymentroute.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  stripeWebhook
);
export default paymentroute;