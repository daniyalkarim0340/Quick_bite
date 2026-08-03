import Router from "express";
import { createReview, deleteReview, getProductReviews } from "../controller/productreview.contollar.js";
import { authMiddleware } from "../middlewares/authmiddleware.js";
import { role } from "../middlewares/roles.js"

const productReviewRoute = Router();

productReviewRoute.route("/createreview").post(authMiddleware, createReview);
productReviewRoute.route("/getproductreviews/:productId").get(getProductReviews);
productReviewRoute.route("/deletereview/:id").delete(authMiddleware, role, deleteReview);

export default productReviewRoute;