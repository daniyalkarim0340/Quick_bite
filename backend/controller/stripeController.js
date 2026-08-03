import stripe from "../config/stripeApi.js";
import AsyncHandler from "express-async-handler";
import { CustomError } from "../handlers/CustomError.js";


const createPaymentIntent = AsyncHandler(async (req, res, next) => {
    const { amount, currency = 'usd', orderId } = req.body;

    if (!amount || !orderId) {
        return next(CustomError(400, "Amount and Order ID are required"))
    }

    //create the payment intent with the stripe api
    const paymentIntent = await stripe.paymentIntents.create({
        amount, // convert dollars → cents
        currency,
        metadata: { orderId: String(orderId) },
    })

    res.status(200).json({
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id,
    });

})


// Webhook handler (called by Stripe after payment)
const handleWebhook = AsyncHandler(async (req, res) => {
    const sig = req.headers['stripe-signature'];

    let event;
    try {
        event = stripe.webhooks.constructEvent(
            req.body,                               // must be raw Buffer
            sig,
            process.env.STRIPE_WEBHOOK_SECRET
        );
    } catch (err) {
        return res.status(400).json({ error: `Webhook error: ${err.message}` });
    }

    switch (event.type) {
        case 'payment_intent.succeeded': {
            const intent = event.data.object;
            const orderId = intent.metadata.orderId;
            console.log(`✅ Payment succeeded for order ${orderId}`);
            // TODO: update DB, notify restaurant
            break;
        }
        case 'payment_intent.payment_failed': {
            const intent = event.data.object;
            console.log(`❌ Payment failed for order ${intent.metadata.orderId}`);
            break;
        }
        default:
            console.log(`Unhandled event: ${event.type}`);
    }

    res.json({ received: true });
});

// Get PaymentIntent status (useful for polling/debugging)
const getPaymentStatus = AsyncHandler(async (req, res) => {
    try {
        const { paymentIntentId } = req.params;
        const intent = await stripe.paymentIntents.retrieve(paymentIntentId);
        res.json({ status: intent.status, amount: intent.amount / 100 });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export { createPaymentIntent, handleWebhook, getPaymentStatus }