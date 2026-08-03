import express from "express";
import { ChangePassword, getProfile, updateProfile } from "../controller/user.controllar.js";
import { authMiddleware } from "../middlewares/authmiddleware.js";
import { imagemulter } from "../middlewares/multer.js";
import { changePasswordSchema } from "../schemas/changepassword.js";
import { schemaValidation } from "../middlewares/schemaValidation.js";

const Imagerouter = express.Router();
Imagerouter.get("/profile", authMiddleware, getProfile);
Imagerouter.put(
  "/profile/update",
  authMiddleware,
  imagemulter(5, ["image/jpeg", "image/png"]).single("profileImage"),
  updateProfile
);

Imagerouter.post(
  "/change-password",
  schemaValidation(changePasswordSchema),
  authMiddleware, ChangePassword

);

export default Imagerouter;