import asyncHandler from "express-async-handler";
import Product from "../models/productModel.js";
import { uploadtocloudinary, deleteFromCloudinary } from "../utils/uploadtocloundary.js";
import { CustomError } from "../handlers/CustomError.js";
import { Apifeature } from "../utils/apiFeatures.js";
import { Category } from "../models/categories.js"
import mongoose from "mongoose";

const createProduct = asyncHandler(async (req, res) => {
    const { name, description, category, price, stock, variants } = req.body;

    // Parse variants if it's a string (from FormData)
    let parsedVariants = variants;
    if (typeof variants === "string") {
        try {
            parsedVariants = JSON.parse(variants);
            // Filter out empty variants
            parsedVariants = parsedVariants.filter(variant =>
                variant && (variant.size || variant.price || variant.stock)
            );
        } catch (error) {
            parsedVariants = [];
        }
    }

    // ── Resolve category name → ObjectId ──────────────────────────────────────
    let categoryId;
    if (category) {
        // Check if it's already a valid ObjectId
        if (mongoose.Types.ObjectId.isValid(category)) {
            categoryId = category;
        } else {
            // Try to find by name
            const categoryDoc = await Category.findOne({
                name: { $regex: new RegExp(`^${category}$`, "i") },
            });
            if (!categoryDoc) {
                return res.status(400).json({
                    success: false,
                    message: `Category "${category}" not found`,
                });
            }
            categoryId = categoryDoc._id;
        }
    }

    // ── Images
    let images = [];
    if (req.files) {
        const filesArray = Array.isArray(req.files)
            ? req.files
            : Object.values(req.files).flat();
        
        if (filesArray.length > 3) {
            return res.status(400).json({
                success: false,
                message: "Maximum 3 images allowed",
            });
        }

        for (const file of filesArray) {
            const result = await uploadtocloudinary({
                resource_type: "image",
                buffer: file.buffer,
                folder: "products",
            });
            images.push({
                public_id: result.public_id,
                secure_url: result.secure_url,
            });
        }
    }

    const product = await Product.create({
        name,
        description,
        category: categoryId,
        image: images.length > 0 ? images[0] : undefined,
        images: images.length > 0 ? images : [],
        price: price !== undefined ? Number(price) : undefined,
        stock: stock !== undefined ? Number(stock) : undefined,
        variants: parsedVariants,
    });

    res.status(201).json({ success: true, product });
});

// productcontrollar.js
const getAllProducts = asyncHandler(async (req, res) => {
    const querystr = { ...req.query };

    // category handling (your existing logic)
    if (querystr.category) {
        const categoryDoc = await Category.findOne({
            name: { $regex: new RegExp(`^${querystr.category}$`, "i") },
        });

        if (!categoryDoc) {
            return res.status(200).json({
                success: true,
                product: [],
                totalProducts: 0,
                searchcount: 0,
            });
        }

        querystr.category = categoryDoc._id;
    }

    if (querystr.keyword && !querystr.search) {
        querystr.search = querystr.keyword;
    }

    const allowedFields = ["name", "description", "category", "price"];

    const apiFeatureobj = new Apifeature(Product.find(), querystr, allowedFields)
        .filter()
        .sort()
        .search()
        .paginate();

    // ✅ POPULATE CATEGORY + ADD REVIEWS INFO
    const product = await apiFeatureobj.query
        .populate("category", "name")
        .select("-__v");

    const categoryFilter = querystr.category ? { category: querystr.category } : {};
    const totalProducts = await Product.countDocuments(categoryFilter);

    const keyword = String(querystr.search || "").trim();

    const searchFilter = keyword
        ? {
            $or: [
                { name: { $regex: keyword, $options: "i" } },
                { description: { $regex: keyword, $options: "i" } },
            ],
        }
        : null;

    const searchcount = searchFilter
        ? await Product.countDocuments({
            ...categoryFilter,
            ...searchFilter,
        })
        : totalProducts;

    // ✅ FINAL RESPONSE
    res.status(200).json({
        success: true,
        product: product.map((p) => ({
            ...p._doc,
            // ensure frontend always gets safe defaults
            averageRating: p.averageRating || 0,
            numReviews: p.numReviews || 0,
        })),
        totalProducts,
        searchcount,
    });
});
const getProductById = asyncHandler(async (req, res, next) => {
    const product = await Product.findById(req.params.id).populate("category", "name");
    if (!product) {
        return next(new CustomError(404, "Product not found"));
    }
    res.status(200).json({ success: true, product });
})

const getProductsByCategory = asyncHandler(async (req, res, next) => {
    const { category } = req.query;

    if (!category) {
        return next(new CustomError(400, "Category query is required"));
    }

    try {
        // Find category by name first
        const categoryDoc = await Category.findOne({
            name: { $regex: new RegExp(`^${category}$`, "i") }
        });

        if (!categoryDoc) {
            return res.json([]); // Return empty array if category not found
        }

        // Then find products by category ObjectId
        const products = await Product.find({
            category: categoryDoc._id
        }).populate('category', 'name');

        res.json(products);
    } catch (error) {
        console.error("Error in getProductsByCategory:", error);
        res.json([]);
    }
});


// DELETE PRODUCT
const deleteProduct = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found",
        });
    }

    // Delete images from Cloudinary
    if (product.images && product.images.length > 0) {
        for (const img of product.images) {
            if (img.public_id) {
                await deleteFromCloudinary(img.public_id);
            }
        }
    }

    await Product.findByIdAndDelete(id);

    return res.status(200).json({
        success: true,
        message: "Product deleted successfully",
    });
});


const updateProduct = asyncHandler(async (req, res, next) => {
    const { id } = req.params;
    const { name, description, category, price, stock, variants, existingImages } = req.body;

    // Parse variants if it's a string (from FormData)
    let parsedVariants = variants;
    if (typeof variants === "string") {
        try {
            parsedVariants = JSON.parse(variants);
            parsedVariants = parsedVariants.filter(variant =>
                variant && (variant.size || variant.price || variant.stock)
            );
        } catch (error) {
            parsedVariants = [];
        }
    }

    console.log("[DEBUG] req.body.existingImages:", req.body.existingImages);

    // Parse existingImages if it's a string
    let parsedExistingImages = [];
    if (existingImages) {
        try {
            parsedExistingImages = JSON.parse(existingImages);
        } catch (error) {
            console.error("[DEBUG] Failed to parse existingImages:", error);
            parsedExistingImages = [];
        }
    } else {
        console.warn("[DEBUG] existingImages missing in request body!");
    }

    const priceValue = price !== undefined ? Number(price) : undefined;
    const stockValue = stock !== undefined ? Number(stock) : undefined;

    // Find existing product
    const product = await Product.findById(id);
    if (!product) {
        return next(new CustomError(404, "Product not found"));
    }

    // Normalize existing images to objects and ensure we have secure_url/public_id
    let imagesToKeep = parsedExistingImages.map(img => {
        if (!img) return null;
        if (typeof img === 'string') {
            const original = product.images.find(i => i.secure_url === img) || 
                             (product.image?.secure_url === img ? product.image : null);
            return original || { secure_url: img };
        }
        return img;
    }).filter(Boolean);

    // Safety Fallback: If existingImages was NOT sent in the request,
    // assume we want to keep the old ones (prevent accidental wipe)
    if (existingImages === undefined) {
        console.warn("[DEBUG] Safety Fallback: existingImages missing in request body! Keeping all current images.");
        imagesToKeep = product.images || [];
    }

    const currentImages = product.images || [];
    
    // Identify images to delete from Cloudinary
    // Compare by secure_url to be safe across different formats
    const imagesToRemove = currentImages.filter(img => {
        const imgId = img.public_id;
        const imgUrl = img.secure_url;
        
        const isKept = imagesToKeep.some(keep => {
            if (!keep) return false;
            const keepId = typeof keep === 'object' ? keep.public_id : null;
            const keepUrl = typeof keep === 'object' ? keep.secure_url : keep;
            
            if (keepId && imgId && keepId === imgId) return true;
            if (keepUrl && imgUrl && keepUrl === imgUrl) return true;
            return false;
        });
        
        return !isKept;
    });

    // Delete removed images from Cloudinary
    for (const img of imagesToRemove) {
        if (img.public_id) {
            await deleteFromCloudinary(img.public_id);
        }
    }

    let newImages = [];

    // Handle new image uploads from multer
    if (req.files && Object.keys(req.files).length > 0) {
        const filesArray = Array.isArray(req.files)
            ? req.files
            : Object.values(req.files).flat();

        for (const file of filesArray) {
            const result = await uploadtocloudinary({
                resource_type: "image",
                buffer: file.buffer,
                folder: "products",
            });

            newImages.push({
                public_id: result.public_id,
                secure_url: result.secure_url,
            });
        }
    }

    // Combine kept images and new images
    const finalImages = [...imagesToKeep, ...newImages];

    if (finalImages.length === 0) {
        return res.status(400).json({
            success: false,
            message: "At least one image is required",
        });
    }

    const updateData = {
        name: name || product.name,
        description: description || product.description,
        category: category || product.category,
        price: priceValue ?? product.price,
        stock: stockValue ?? product.stock,
        variants: parsedVariants !== undefined ? parsedVariants : product.variants,
        images: finalImages,
        image: finalImages[0]
    };

    const updatedProduct = await Product.findByIdAndUpdate(id, updateData, { 
        new: true, 
        runValidators: true 
    });

    if (!updatedProduct) {
        return next(new CustomError(500, "Failed to update product"));
    }

    res.status(200).json({
        success: true,
        message: "Product updated successfully",
        product: updatedProduct,
    });
});

export { createProduct, getAllProducts, getProductById, getProductsByCategory, deleteProduct, updateProduct };
