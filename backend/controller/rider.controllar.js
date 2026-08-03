import Rider from '../models/rider.mdel.js';
import expressAsyncHandler from "express-async-handler";
import { CustomError } from "../handlers/CustomError.js";


export const createRiderApplication = expressAsyncHandler(async (req, res, next) => {
  const { email } = req.body;

  const existingRider = await Rider.findOne({ email });
  if (existingRider) {
    return next(new CustomError('An application with this email already exists.', 400));
  }

  const rider = await Rider.create(req.body);

  res.status(201).json({
    success: true,
    message: 'Application received successfully.',
    data: rider
  });
});


export const getAllRiders = expressAsyncHandler(async (req, res, next) => {
  const riders = await Rider.find().sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: riders.length,
    data: riders
  });
});

// @desc    Delete a rider application
// @route   DELETE /api/riders/:id
// @access  Private/Admin
export const deleteRider = expressAsyncHandler(async (req, res, next) => {
  const rider = await Rider.findById(req.params.id);

  if (!rider) {
    return next(new CustomError(`Rider not found with id of ${req.params.id}`, 404));
  }

  // Use deleteOne or findByIdAndDelete to trigger any middleware if necessary
  await rider.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Rider record purged successfully',
    data: {}
  });
});