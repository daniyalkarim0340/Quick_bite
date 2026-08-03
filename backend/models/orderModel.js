
import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    trackingId: {
      type: String,
      required: true,
      unique: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    items: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
        },
        name: String,
        image: String,
        size: String,
        price: Number,
        quantity: Number,
      },
    ],

    totalAmount: Number,
    deliveryFee: {
      type: Number,
      default: 250,
    },
    currency: {
      type: String,
      enum: ["PKR", "USD", "EUR", "GBP", "AED"],
      default: "PKR",
    },

    status: {
      type: String,
      enum: ["pending", "preparing", "out_for_delivery", "delivered", "cancelled"],
      default: "pending",
    },

    paymentMethod: {
      type: String,
      enum: ["cash_on_delivery", "card"],
    },

    isPaid: {
      type: Boolean,
      default: false,
    },

    deliveryAddress: {
      street: String,
      city: String,
      phone: String,
    },
    description: String,
    originalPrice: Number,    // pre-offer price per unit
    offerDiscount: Number,    // discount amount per unit
    offerTitle: String,    // e.g. "Summer Sale"
    discount: Number,    // bulk discount rupee amount
    discountRate: Number,    // e.g. 5 (for 5%)
  },
  { timestamps: true }
);


export default mongoose.model("Order", orderSchema);