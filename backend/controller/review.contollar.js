import expressAsyncHandler from "express-async-handler";
import Review from "../models/customerreview.model.js";
import { CustomError } from "../handlers/CustomError.js";

const CreateReview = expressAsyncHandler(async (req, res, next) => {
  const { location, rating, comment } = req.body;

  const safeLocation = typeof location === "string" ? location.trim() : "";

  if (!rating || !comment) {
    return next(
      new CustomError(400, "Please provide rating and comment")
    );
  }

  if (!req.user) {
    return next(
      new CustomError(401, "You must be logged in to post a review")
    );
  }

  
  const review = await Review.create({
    user: req.user._id,
    userName: req.user.name,
    userImage: req.user.profileImage?.secure_url || req.user.profileImage || "",
    location: safeLocation,
    rating,
    comment,
  });

  res.status(201).json({
    success: true,
    message: "Review created successfully",
    review,
  });
});
const getAllReviews = expressAsyncHandler(async (req, res, next) => {
  const reviews = await Review.find({})
    .populate("user", "name profileImage")
    .sort({ createdAt: -1 });

  if (!reviews || reviews.length === 0) {
    return next(new CustomError(404, "No reviews found"));
  }

  res.status(200).json({
    success: true,
    count: reviews.length,
    reviews,
  });
});

const DeleteReview = expressAsyncHandler(async (req, res, next) => {
  const { id } = req.params;

  // 1. Find the review
  const review = await Review.findById(id);

  if (!review) {
    return next(new CustomError(404, "Review not found"));
  }

//  3. Delete the review
  await Review.findByIdAndDelete(id);

  res.status(200).json({
    success: true,
    message: "Review deleted successfully",
  });
});

export { CreateReview, getAllReviews,DeleteReview};



