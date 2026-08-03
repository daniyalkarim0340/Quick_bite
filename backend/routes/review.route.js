import express from "express";
import {CreateReview,DeleteReview,getAllReviews} from "../controller/review.contollar.js";
import { schemaValidation } from "../middlewares/schemaValidation.js";
import reviewZodSchema from "../schemas/reviewschema.js";
import { authMiddleware } from "../middlewares/authmiddleware.js";
import { role } from "../middlewares/roles.js";



const reviewrouter = express.Router();

//  CREATE REVIEW
reviewrouter.post(
  "/",
  authMiddleware,
  schemaValidation(reviewZodSchema),
  CreateReview
);
reviewrouter.get("/all", getAllReviews);
reviewrouter.delete("/:id",authMiddleware,role, DeleteReview);

export default reviewrouter;