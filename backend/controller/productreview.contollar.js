

import Product from "../models/productModel.js";
import Order from "../models/orderModel.js";
import { proReview } from "../models/product.review.model.js";
import asyncHandler from "express-async-handler";
import { CustomError } from "../handlers/CustomError.js";
import mongoose from "mongoose";

// ================================
// CREATE REVIEW
// ================================
export const createReview = asyncHandler(async (req, res, next) => {
  const { productId, orderId, rating, comment } = req.body;

  // 1. Find order (must belong to user)
  const order = await Order.findOne({
    _id: orderId,
    // user: req.user._id,
  });

  if (!order) {
    return next(new CustomError(404, "Order not found"));
  }

  // 2. Check delivery status
  if (order.status !== "delivered") {
    return next(
      new CustomError(400, "You can review only after delivery")
    );
  }

  // 3. Check if product exists in order
  const productExists = order.items.find(
    (item) => item.product.toString() === productId
  );

  if (!productExists) {
    return next(
      new CustomError(400, "Product not found in this order")
    );
  }

  // 4. Prevent duplicate review for SAME order + product + user
  const alreadyReviewed = await proReview.findOne({
    user: req.user.id,
    product: productId,
    order: orderId,
  });

  if (alreadyReviewed) {
    return next(
      new CustomError(
        400,
        "You already reviewed this product for this order"
      )
    );
  }

  // 5. Create review
  const review = await proReview.create({
    user: req.user.id,
    product: productId,
    order: orderId,
    rating,
    comment,
  });

  res.status(201).json({
    success: true,
    data: review,
  });
});


// ================================
// GET REVIEWS OF A PRODUCT
// ================================
export const getProductReviews = asyncHandler(async (req, res) => {
  const reviews = await proReview.find({
    product: req.params.productId,
  })
    .populate("user", "name profileImage") // populate user name and profile picture
    .sort("-createdAt");

  res.status(200).json({
    success: true,
    count: reviews.length,
    data: reviews,
  });
});


// ================================
// DELETE REVIEW (ADMIN ONLY)
// ================================
export const deleteReview = asyncHandler(async (req, res, next) => {
  const review = await proReview.findById(req.params.id);

  if (!review) {
    return next(new CustomError(404, "Review not found"));
  }

  // only admin can delete
  if (req.user.role !== "admin") {
    return next(
      new CustomError(403, "Only admin can delete reviews")
    );
  }

  await review.deleteOne();

  res.status(200).json({
    success: true,
    message: "Review deleted successfully",
  });
});
