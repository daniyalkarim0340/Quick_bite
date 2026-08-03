// routes/category.routes.js
import express from "express";
import {
    getAllCategories,
    createCategory,
    updateCategory,
    deleteCategory,
} from "../controller/categories.js"
import { role } from "../middlewares/roles.js";
import { authMiddleware } from "../middlewares/authmiddleware.js";

const categoryRouter = express.Router();


categoryRouter.route("/").get(authMiddleware, role, getAllCategories);
categoryRouter.route("/").post(authMiddleware, role, createCategory);
categoryRouter.route("/:id").put(authMiddleware, role, updateCategory);
categoryRouter.route("/:id").delete(authMiddleware, role, deleteCategory);

export default categoryRouter;