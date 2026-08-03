import Stripe from "stripe";
import Order from "../models/orderModel.js";
import { notifyOrder } from "../socket/notify.js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const CURRENCY_RATES_FROM_PKR = {
  PKR: 1,
  USD: 0.0036,
  EUR: 0.0033,
  GBP: 0.0028,
  AED: 0.013,
};

export const processPayment = async (req, res) => {
  try {
    const { orderId } = req.body;

    // 1. Fetch the order from your DB to get the actual amount
    const order = await Order.findById(orderId);
    
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }
    const selectedCurrency = order.currency || req.user?.Currency || "PKR";
    const rate = CURRENCY_RATES_FROM_PKR[selectedCurrency];
    if (!rate) {
      return res.status(400).json({
        success: false,
        message: "Unsupported currency for payment.",
      });
    }
    const convertedAmount = Number((order.totalAmount * rate).toFixed(2));
    const amountInMinorUnits = Math.round(convertedAmount * 100);
    if (amountInMinorUnits <= 0) {
      return res.status(400).json({
        success: false,
        message: "Calculated payment amount is invalid.",
      });
    }

    // 2. Create Stripe Payment Intent
    const metadata = { 
      orderId: order._id.toString(),
      userId: req.user._id.toString(),
      currency: selectedCurrency,
    };
    console.log("Creating PaymentIntent with metadata:", metadata);

    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountInMinorUnits,
      currency: selectedCurrency.toLowerCase(),
      payment_method_types: ["card"],
      metadata,
    });

    console.log("PaymentIntent created:", {
      id: paymentIntent.id,
      metadata: paymentIntent.metadata
    });

    // 3. Return the secret to the frontend
    res.status(200).json({
      success: true,
      clientSecret: paymentIntent.client_secret,
      currency: selectedCurrency,
      amount: convertedAmount,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


export const stripeWebhook = async (req, res) => {
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body, 
      sig, 
      process.env.STRIPE_WEBHOOK_SECRET // Get this from Stripe CLI or Dashboard
    );
  } catch (err) {
    console.error("Webhook signature verification failed.", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  console.log("🔔 Stripe webhook received:", { id: event.id, type: event.type });
  
  // Log all events for debugging
  if (event.type !== "payment_intent.succeeded") {
    console.log("  → Ignoring event (not payment_intent.succeeded):", event.type);
  }

  // Handle the successful payment event
  if (event.type === "payment_intent.succeeded") {
    const paymentIntent = event.data.object;
    const orderId = paymentIntent.metadata?.orderId;
    
    console.log("🔔 Webhook - payment_intent.succeeded received:");
    console.log("  - PaymentIntent ID:", paymentIntent.id);
    console.log("  - Order ID from metadata:", orderId);
    console.log("  - Full metadata:", paymentIntent.metadata);

    if (!orderId) {
      console.error("❌ No orderId in payment intent metadata!");
      return res.json({ received: true, error: "No orderId in metadata" });
    }

    try {
      // Finally, update isPaid to TRUE
      const updated = await Order.findByIdAndUpdate(orderId, {
        isPaid: true,
        status: "preparing" // Move from 'pending' to 'preparing'
      }, { new: true });

      if (!updated) {
        console.error("⚠️ Webhook could not update order (not found):", orderId);
      } else {
        notifyOrder("paid", updated);
        console.log(`✅ Order ${orderId} updated successfully:`);
        console.log(`   - isPaid: ${updated.isPaid}`);
        console.log(`   - status: ${updated.status}`);
      }
    } catch (err) {
      console.error("❌ Error updating order:", err.message);
    }
  }

  res.json({ received: true });
};