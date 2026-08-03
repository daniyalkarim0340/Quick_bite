// models/offerModel.js
import mongoose from "mongoose";

const offerSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },

    description: {
      type: String,
      trim: true,
      maxlength: [500, "Description cannot exceed 500 characters"],
    },

    // Specific products
    products: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
      },
    ],

    // Categories - all products in these categories get the offer
    categories: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
      },
    ],

    discountType: {
      type: String,
      enum: ["percentage", "fixed"],
      required: [true, "Discount type is required"],
    },

    discountValue: {
      type: Number,
      required: [true, "Discount value is required"],
      min: [0, "Discount value cannot be negative"],
    },

    startTime: {
      type: Date,
      required: [true, "Start time is required"],
    },

    endTime: {
      type: Date,
      required: [true, "End time is required"],
    },

    isActive: {
      type: Boolean,
      default: false,
    },

    claimedBy: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        claimedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Validation: At least one product or category must be selected
offerSchema.pre("save", function () {
  if (this.products.length === 0 && this.categories.length === 0) {
    throw new Error("At least one product or category is required");
  }
});

// Validation: End time must be after start time
offerSchema.pre("validate", function () {
  if (this.startTime >= this.endTime) {
    throw new Error("End time must be after start time");
  }
});

// Index for active offers lookup
offerSchema.index({ isActive: 1, startTime: 1, endTime: 1 });

const Offer = mongoose.model("Offers", offerSchema);

export default Offer;