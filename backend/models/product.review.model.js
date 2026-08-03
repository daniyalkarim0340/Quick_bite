// models/Review.js
import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },
  rating: {
    type: Number,
    required: [true, 'Please add a rating between 1 and 5'],
    min: 1,
    max: 5
  },
  comment: {
    type: String,
    required: [true, 'Please add a comment'],
    trim: true
  },
  verifiedPurchase: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

// Prevent 1 user from reviewing 1 product in 1 order multiple times
reviewSchema.index({ order: 1, product: 1, user: 1 }, { unique: true });

// Static method to calculate average rating
reviewSchema.statics.calculateAverage = async function(productId) {
  const stats = await this.aggregate([
    { $match: { product: productId } },
    {
      $group: {
        _id: '$product',
        numReviews: { $sum: 1 },
        averageRating: { $avg: '$rating' }
      }
    }
  ]);

  try {
    await mongoose.model('Product').findByIdAndUpdate(productId, {
      numReviews: stats.length > 0 ? stats[0].numReviews : 0,
      averageRating: stats.length > 0 ? stats[0].averageRating.toFixed(1) : 0,
    });
  } catch (err) {
    console.error(err);
  }
};

// Automate math on Save
reviewSchema.post('save', function() {
  this.constructor.calculateAverage(this.product);
});

// Automate math on Delete (Admin action)
reviewSchema.post('remove', function() {
  this.constructor.calculateAverage(this.product);
});

export const proReview = mongoose.model('proReview', reviewSchema);