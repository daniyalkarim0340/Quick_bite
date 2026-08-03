import express from "express";
import { 
  createOffer, 
  getOffers,
  getOfferById,
  updateOffer,
  deleteOffer, 
  activateOffer,
  checkClaimStatus,
  claimOffer
} from "../controller/offer.controllar.js";

import { schemaValidation } from "../middlewares/schemaValidation.js";
import { authMiddleware } from "../middlewares/authmiddleware.js";
import { createOfferSchema, updateOfferSchema } from "../schemas/offer.schema.js";


const offerRouter = express.Router();

// Routes
offerRouter.post("/", schemaValidation(createOfferSchema), createOffer);
offerRouter.get("/", getOffers);
offerRouter.get("/:id", getOfferById);
offerRouter.put("/:id", schemaValidation(updateOfferSchema), updateOffer);
offerRouter.delete("/:id", deleteOffer);
offerRouter.patch("/:id/activate", activateOffer);
offerRouter.get("/:id/claim-status", authMiddleware, checkClaimStatus);
offerRouter.post("/:id/claim", authMiddleware, claimOffer);

export default offerRouter;