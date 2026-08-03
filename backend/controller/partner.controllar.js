import asyncHandler from "express-async-handler";
import { CustomError } from "../handlers/CustomError.js";
import Partner from '../models/partner.model.js';

// @desc    Submit partnership application
// @route   POST /api/partner
// @access  Public
export const createPartnerApplication = asyncHandler(async (req, res, next) => {
  const {
    firstName,
    lastName,
    businessName,
    businessType,
    email,
    phone,
    address,
  } = req.body;

  // 1. Required field validation
  if (!firstName || !lastName || !businessName || !businessType || !email || !phone || !address) {
    return next(new CustomError('Please provide all required fields', 400));
  }

  // 2. Validate phone format server-side
  //    Accepts: +923001234567 (E.164) — frontend normalizePhone() sends this format
  const PK_PHONE_REGEX = /^\+92(3\d{2}|42\d)\d{7}$/;
  if (!PK_PHONE_REGEX.test(phone)) {
    return next(new CustomError('Please provide a valid Pakistani phone number', 400));
  }

  // 3. Check for duplicate email OR phone
  const existingByEmail = await Partner.findOne({ email });
  if (existingByEmail) {
    return next(new CustomError('An application with this email has already been submitted', 409));
  }

  const existingByPhone = await Partner.findOne({ phone });
  if (existingByPhone) {
    return next(new CustomError('An application with this phone number has already been submitted', 409));
  }

  // 4. Create the document
  //    NOTE: agreedToTerms and bio are intentionally excluded —
  //    they are frontend-only fields not part of the Partner schema.
  const partner = await Partner.create({
    firstName,
    lastName,
    businessName,
    businessType,
    email,
    phone,
    address,
  });

  // 5. Success response
  if (partner) {
    res.status(201).json({
      success: true,
      message: 'Application received. We will be in touch shortly!',
      data: {
        id: partner._id,
        businessName: partner.businessName,
      },
    });
  } else {
    return next(new CustomError('Invalid application data', 400));
  }
});

// @desc    Get all partnership applications
// @route   GET /api/partner
// @access  Private/Admin
export const getPartnerApplications = asyncHandler(async (req, res, next) => {
  const partners = await Partner.find({}).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: partners.length,
    data: partners,
  });
});

// @desc    Delete a partnership application
// @route   DELETE /api/partner/:id
// @access  Private/Admin
export const deletePartnerApplication = asyncHandler(async (req, res, next) => {
  const partner = await Partner.findById(req.params.id);

  if (!partner) {
    return next(new CustomError('Application not found', 404));
  }

  await partner.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Application removed successfully',
  });
});