// controller/offer.controllar.js - COMPLETE FIXED VERSION

import asyncHandler from "express-async-handler";
import { CustomError } from "../handlers/CustomError.js";
import Product from "../models/productModel.js";
import offerModel from "../models/offer.model.js";
import { Category } from "../models/categories.js";
import { Apifeature } from "../utils/apiFeatures.js";

// CREATE OFFER
export const createOffer = asyncHandler(async (req, res, next) => {
  const {
    title,
    description,
    products,
    categories,
    discountType,
    discountValue,
    startTime,
    endTime,
    isActive,
  } = req.body;

  // Validation
  if ((!products || products.length === 0) && (!categories || categories.length === 0)) {
    return next(new CustomError(400, "At least one product or category is required"));
  }

  // Check products exist
  if (products && products.length > 0) {
    const count = await Product.countDocuments({ _id: { $in: products } });
    if (count !== products.length) {
      return next(new CustomError(404, "One or more products not found"));
    }
  }

  // Check categories exist
  if (categories && categories.length > 0) {
    const count = await Category.countDocuments({ _id: { $in: categories } });
    if (count !== categories.length) {
      return next(new CustomError(404, "One or more categories not found"));
    }
  }

  const offer = await offerModel.create({
    title,
    description,
    products: products || [],
    categories: categories || [],
    discountType,
    discountValue,
    startTime,
    endTime,
    isActive: isActive ?? true,
  });

  res.status(201).json({
    success: true,
    message: "Offer created successfully",
    data: offer,
  });
});

// GET ALL OFFERS - WITH PAGINATION, SEARCH, SORT
export const getOffers = asyncHandler(async (req, res, next) => {
  const now = new Date();
  const queryStr = { ...req.query };

  if (queryStr.search && !queryStr.keyword) {
    queryStr.keyword = queryStr.search;
  }
  if (queryStr.keyword && !queryStr.search) {
    queryStr.search = queryStr.keyword;
  }

  // Allowed fields for search/filter
  const allowedFields = ["title", "description", "discountType", "isActive"];

  // Base query - for admin, show ALL offers (including expired/inactive)
  // For public API, filter by isActive and not expired
  let baseQuery;
  if (queryStr.admin === "true") {
    // Admin view - show all offers
    baseQuery = offerModel.find({});
  } else {
    // Public view - only active, non-expired offers
    baseQuery = offerModel.find({
      isActive: true,
      endTime: { $gte: now },
    });
  }

  // Manual search for title (since Apifeature.search() looks for 'name' field)
  if (queryStr.search) {
    const keyword = String(queryStr.search).trim();
    if (keyword) {
      baseQuery = baseQuery.find({
        title: { $regex: keyword, $options: 'i' }
      });
    }
  }

  // Apply ApiFeature (without search since we handled it manually)
  const apiFeature = new Apifeature(baseQuery, queryStr, allowedFields)
    .filter()
    .sort();

  // Count total
  const totalOffers = await apiFeature.query.clone().countDocuments();

  // Apply pagination and execute
  const offers = await apiFeature
    .paginate()
    .query
    .populate("products", "name price image images stock")
    .populate("categories", "name");

  // Calculate discounts for each offer
  const offersWithDiscount = await Promise.all(
    offers.map(async (offer) => {
      let allProducts = [...offer.products];

      // Add products from categories
      if (offer.categories?.length > 0) {
        const categoryIds = offer.categories.map((c) => c._id);
        const catProducts = await Product.find({
          category: { $in: categoryIds },
          price: { $gt: 0 },
        }).select("name price image images stock");

        const existingIds = new Set(allProducts.map((p) => p._id.toString()));
        catProducts.forEach((prod) => {
          if (!existingIds.has(prod._id.toString())) {
            allProducts.push(prod);
          }
        });
      }

      // Calculate discounts
      const productsWithDiscount = allProducts
        .filter((p) => p.price > 0)
        .map((p) => {
          const original = p.price;
          let discount = 0;
          let final = original;

          if (offer.discountType === "percentage") {
            discount = (original * offer.discountValue) / 100;
            final = original - discount;
          } else {
            discount = offer.discountValue;
            final = original - discount;
          }

          return {
            _id: p._id,
            name: p.name,
            image: p.image,
            images: Array.isArray(p.images) ? p.images : [],
            stock: p.stock,
            originalPrice: original,
            discountAmount: Math.round(discount),
            finalPrice: Math.max(0, Math.round(final)),
            savings: Math.round(discount),
          };
        });

      return {
        offerId: offer._id,
        title: offer.title,
        description: offer.description,
        discountType: offer.discountType,
        discountValue: offer.discountValue,
        validFrom: offer.startTime,
        validUntil: offer.endTime,
        isActive: offer.isActive,
        status: offer.startTime <= now ? "active" : "upcoming",
        products: productsWithDiscount,
        categories: offer.categories,
        totalProducts: productsWithDiscount.length,
      };
    })
  );

  res.status(200).json({
    success: true,
    count: offersWithDiscount.length,
    totalOffers,
    offers: offersWithDiscount,
  });
});

// GET SINGLE OFFER
export const getOfferById = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const now = new Date();

  const offer = await offerModel
    .findById(id)
    .populate("products", "name price image images stock")
    .populate("categories", "name");

  if (!offer) return next(new CustomError(404, "Offer not found"));

  // Calculate products with discount (same logic as above)
  let allProducts = [...offer.products];
  if (offer.categories?.length > 0) {
    const catIds = offer.categories.map((c) => c._id);
    const catProds = await Product.find({
      category: { $in: catIds },
      price: { $gt: 0 },
    }).select("name price image images stock");

    const existing = new Set(allProducts.map((p) => p._id.toString()));
    catProds.forEach((p) => {
      if (!existing.has(p._id.toString())) allProducts.push(p);
    });
  }

  const productsWithDiscount = allProducts
    .filter((p) => p.price > 0)
    .map((p) => {
      const original = p.price;
      let discount = 0;
      let final = original;

      if (offer.discountType === "percentage") {
        discount = (original * offer.discountValue) / 100;
        final = original - discount;
      } else {
        discount = offer.discountValue;
        final = original - discount;
      }

      return {
        _id: p._id,
        name: p.name,
        image: p.image,
        images: Array.isArray(p.images) ? p.images : [],
        stock: p.stock,
        originalPrice: original,
        discountAmount: Math.round(discount),
        finalPrice: Math.max(0, Math.round(final)),
        savings: Math.round(discount),
      };
    });

  res.status(200).json({
    success: true,
    data: {
      offerId: offer._id,
      title: offer.title,
      description: offer.description,
      discountType: offer.discountType,
      discountValue: offer.discountValue,
      validFrom: offer.startTime,
      validUntil: offer.endTime,
      isActive: offer.isActive,
      status: offer.startTime <= now && offer.endTime >= now ? "active" :
        offer.startTime > now ? "upcoming" : "expired",
      products: productsWithDiscount,
      categories: offer.categories,
      totalProducts: productsWithDiscount.length,
    },
  });
});

// UPDATE OFFER
export const updateOffer = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const {
    title,
    description,
    products,
    categories,
    discountType,
    discountValue,
    startTime,
    endTime,
    isActive,
  } = req.body;

  const offer = await offerModel.findById(id);
  if (!offer) return next(new CustomError(404, "Offer not found"));

  // Validate
  const newProds = products !== undefined ? products : offer.products;
  const newCats = categories !== undefined ? categories : offer.categories;

  if (newProds.length === 0 && newCats.length === 0) {
    return next(new CustomError(400, "At least one product or category required"));
  }

  // Check existence
  if (products?.length > 0) {
    const count = await Product.countDocuments({ _id: { $in: products } });
    if (count !== products.length) {
      return next(new CustomError(404, "One or more products not found"));
    }
  }

  if (categories?.length > 0) {
    const count = await Category.countDocuments({ _id: { $in: categories } });
    if (count !== categories.length) {
      return next(new CustomError(404, "One or more categories not found"));
    }
  }

  // Update
  offer.title = title || offer.title;
  offer.description = description !== undefined ? description : offer.description;
  offer.products = newProds;
  offer.categories = newCats;
  offer.discountType = discountType || offer.discountType;
  offer.discountValue = discountValue !== undefined ? discountValue : offer.discountValue;
  offer.startTime = startTime ? new Date(startTime) : offer.startTime;
  offer.endTime = endTime ? new Date(endTime) : offer.endTime;
  offer.isActive = isActive !== undefined ? isActive : offer.isActive;

  await offer.save();

  res.status(200).json({
    success: true,
    message: "Offer updated successfully",
    data: offer,
  });
});

// DELETE OFFER
export const deleteOffer = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  const offer = await offerModel.findById(id);
  if (!offer) return next(new CustomError(404, "Offer not found"));

  await offerModel.findByIdAndDelete(id);

  res.status(200).json({
    success: true,
    message: "Offer deleted successfully",
    data: { offerId: id, title: offer.title },
  });
});


// ACTIVATE OFFER IMMEDIATELY
export const activateOffer = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const now = new Date();

  const offer = await offerModel.findById(id);
  if (!offer) {
    return next(new CustomError(404, "Offer not found"));
  }

  // Update startTime to now (making it active immediately)
  offer.startTime = now;
  offer.status = "active"
  await offer.save();

  res.status(200).json({
    success: true,
    message: "Offer activated successfully",
    data: {
      offerId: offer._id,
      title: offer.title,
      startTime: offer.startTime,
      status: "active",
    },
  });
});

// CHECK IF USER CLAIMED OFFER
export const checkClaimStatus = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const userId = req.user?._id;

  if (!userId) {
    return next(new CustomError(401, "Please login to check claim status"));
  }

  const offer = await offerModel.findById(id);
  if (!offer) {
    return next(new CustomError(404, "Offer not found"));
  }

  const hasClaimed = offer.claimedBy.some(
    (claim) => claim.user.toString() === userId.toString()
  );

  res.status(200).json({
    success: true,
    hasClaimed,
    claimedAt: hasClaimed
      ? offer.claimedBy.find(
        (claim) => claim.user.toString() === userId.toString()
      )?.claimedAt
      : null,
  });
});

// CLAIM OFFER (ONE TIME ONLY)
export const claimOffer = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const userId = req.user?._id;

  if (!userId) {
    return next(new CustomError(401, "Please login to claim this offer"));
  }

  const offer = await offerModel.findById(id);
  if (!offer) {
    return next(new CustomError(404, "Offer not found"));
  }

  // Debug logging
  console.log("Claim Offer Debug:", {
    offerId: id,
    isActive: offer.isActive,
    isActiveType: typeof offer.isActive,
    endTime: offer.endTime,
    endTimeType: typeof offer.endTime,
    now: new Date(),
    isExpired: new Date() > new Date(offer.endTime),
  });

  // Check if offer is active
  if (!offer.isActive) {
    return next(new CustomError(400, "This offer is inactive. Please activate it first."));
  }

  // Check if offer has expired
  const now = new Date();
  const endTime = new Date(offer.endTime);
  if (now > endTime) {
    return next(new CustomError(400, `This offer expired on ${endTime.toLocaleString()}`));
  }

  // Count how many times this user claimed
  const userClaimCount = offer.claimedBy.filter(
    (claim) => claim.user.toString() === userId.toString()
  ).length;

  // If user reached limit (2 times)
  if (userClaimCount >= 2) {
    return next(
      new CustomError(400, "You can only claim this offer 2 times")
    );
  }

  // Add user to claimedBy
  offer.claimedBy.push({ user: userId, claimedAt: new Date() });
  await offer.save();

  res.status(200).json({
    success: true,
    message: "Offer claimed successfully",
    data: {
      offerId: offer._id,
      title: offer.title,
      claimedAt: new Date(),
    },
  });
});