import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },

  description: {
    type: String,
    required: true,
    trim: true
  },

  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category"
  },

  image: {
    public_id: { type: String },
    secure_url: { type: String }
  },
  images: [
    {
      public_id: { type: String },
      secure_url: { type: String }
    }
  ],

  // Default (for simple products) - required only if no variants exist
  price: {
    type: Number,
    min: [0, "Price cannot be negative"],
    required: function() {
      return !this.variants || this.variants.length === 0;
    }
  },

  stock: {
    type: Number,
    min: [0, "Stock cannot be negative"],
    required: function() {
      return !this.variants || this.variants.length === 0;
    }
  },
 averageRating: {
  type: Number,
  default: 0,
},

numReviews: {
  type: Number,
  default: 0,
},
  //  Optional Variants
  variants: [
    {
      size: {
        type: String,
        enum: ["small", "medium", "large", "extra-large"],
      },
      price: {
        type: Number
      },
      stock: {
        type: Number
      }
    }
  ]

}, { timestamps: true });

const Product = mongoose.model("Product", productSchema);

export default Product;