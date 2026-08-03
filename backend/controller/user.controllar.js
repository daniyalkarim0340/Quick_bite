import AsyncHandler from "express-async-handler";
import { uploadtocloudinary } from "../utils/uploadtocloundary.js";
import { User } from "../models/users.js";
import { CustomError } from "../handlers/CustomError.js";

// UPDATE PROFILE
export const updateProfile = AsyncHandler(async (req, res, next) => {
  const user = req.user;

  if (!user) {
    return next(new CustomError(404, "User not found"));
  }

  if (req.file) {
    try {
      const oldPublicId = user.profileImage?.secure_url || null;

      const result = await uploadtocloudinary({
        resource_type: "image",
        buffer: req.file.buffer,
        folder: "users",
        public_id: oldPublicId,
      });

      user.profileImage = {
        public_url: result.secure_url,
        secure_url: result.public_id,
      };
    } catch (uploadError) {
      console.error("Cloudinary upload error:", uploadError);
      return next(new CustomError(400, "Failed to upload image to Cloudinary"));
    }
  }

  try {
    await user.save();
    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user,
    });
  } catch (saveError) {
    console.error("Database save error:", saveError);
    return next(new CustomError(500, "Failed to save user profile"));
  }
});


// GET PROFILE
export const getProfile = AsyncHandler(async (req, res, next) => {
  const user = req.user;

  if (!user) {
    return next(new CustomError(404, "User not found"));
  }

  res.status(200).json({
    success: true,
    user,
  });
});
// CHANGE PASSWORD
export const ChangePassword = AsyncHandler(async (req, res, next) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    return next(new CustomError(400, "Current and new password are required"));
  }

  const user = await User.findById(req.user._id).select("+password");

  if (!user) {
    return next(new CustomError(404, "User not found"));
  }

  let isMatch;
  try {
    isMatch = await user.comparePassword(currentPassword);
  } catch (err) {
    console.error("Password comparison error:", err);
    return next(new CustomError(500, "Error checking password"));
  }

  if (!isMatch) {
    return next(new CustomError(400, "Current password is incorrect"));
  }

  if (currentPassword === newPassword) {
    return next(new CustomError(400, "New password must be different from current password"));
  }

  try {
    user.password = newPassword;
    await user.save();
    res.status(200).json({
      success: true,
      message: "Password changed successfully",
    });
  } catch (err) {
    console.error("Password save error:", err);
    return next(new CustomError(500, "Failed to save new password"));
  }
});