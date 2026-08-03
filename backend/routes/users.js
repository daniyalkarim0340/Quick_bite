import { Router } from "express";
import { authMiddleware } from "../middlewares/authmiddleware.js"
import { activeUsers, blockedUsers, deleteUsers, getAllUsers } from "../controller/userController.js";
import { role } from "../middlewares/roles.js";

const userRouter = Router();

userRouter.route("/blockedusers/:id").patch(authMiddleware, role, blockedUsers)
userRouter.route("/activeusers/:id").patch(authMiddleware, role, activeUsers)
userRouter.route('/deleteusers/:id').delete(authMiddleware, role, deleteUsers)
userRouter.route("/getallusers").get(authMiddleware, role, getAllUsers)
export default userRouter