// controllers/category.controller.js
// This file contains the controller functions for managing product categories in the admin panel.
import  {Category}  from "../models/categories.js";
import Product from '../models/productModel.js';
import { CustomError } from "../handlers/CustomError.js";
import AsyncHandler from "express-async-handler";

// GET /api/v1/admin/categories
const getAllCategories = AsyncHandler(async (req, res) => {
    const { search = "", page = 1, limit = 30 } = req.query;

    const filter = search
        ? { name: { $regex: search, $options: "i" } }
        : {};

    const [categories, total] = await Promise.all([
        Category.find(filter)
            .sort("-createdAt")
            .skip((page - 1) * limit)
            .limit(Number(limit)),
        Category.countDocuments(filter),
    ]);

    // ✅ Attach product count to each category
    const categoriesWithCount = await Promise.all(
        categories.map(async (cat) => {
            const productCount = await Product.countDocuments({ category: cat._id });
            return { ...cat.toObject(), productCount };
        })
    );

    res.status(200).json({
        success: true,
        data: categoriesWithCount,
        pagination: {
            total,
            page: Number(page),
            totalPages: Math.ceil(total / limit),
        },
    });
});

// POST /api/v1/admin/categories
const createCategory = AsyncHandler(async (req, res, next) => {
    const { name, description } = req.body;

    if (!name) return next(new CustomError(400, "Name is required"));

    const existing = await Category.findOne({ name: { $regex: `^${name}$`, $options: "i" } });
    if (existing) return next(new CustomError(400, "Category already exists"));

    const category = await Category.create({ name, description });

    res.status(201).json({ success: true, data: category });
});

// PUT /api/v1/admin/categories/:id
const updateCategory = AsyncHandler(async (req, res, next) => {
    const { name, description } = req.body;

    const category = await Category.findById(req.params.id);
    if (!category) return next(new CustomError(404, "Category not found"));

    if (name) category.name = name;
    if (description !== undefined) category.description = description;

    await category.save(); // ✅ triggers slug regeneration via pre-save hook

    res.status(200).json({ success: true, data: category });
});

// DELETE /api/v1/admin/categories/:id
const deleteCategory = AsyncHandler(async (req, res, next) => {
    const category = await Category.findById(req.params.id);
    if (!category) return next(new CustomError(404, "Category not found"));

    // ✅ Safety check — don't delete if products are using it
    const productCount = await Product.countDocuments({ category: req.params.id });
    if (productCount > 0) {
        return next(
            new CustomError(400, `Cannot delete — ${productCount} products use this category`)
        );
    }

    await category.deleteOne();
    res.status(200).json({ success: true, message: "Category deleted" });
});

export { getAllCategories, createCategory, updateCategory, deleteCategory };