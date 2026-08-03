import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  // Link to the User who wrote the review
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', 
    required: true
  },
  location: { 
    type: String, 
    default: "" 
  }, 
  rating: { 
    type: Number, 
    required: true, 
    min: 1, 
    max: 5 
  },
  comment: { 
    type: String, 
    required: true 
  },
  reviewDate: { 
    type: Date, 
    default: Date.now 
  }
}, { timestamps: true });

const Review = mongoose.model('Review', reviewSchema);

export default Review;