// models/category.js
import mongoose from "mongoose";
import slugify from "slugify";

const categorySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Category name is required"],
            unique: true,
            trim: true,
        },
        slug: {
            type: String,
            unique: true,
        },
        description: {
            type: String,
            default: "",
        },
        image: {
            public_id: String,
            secure_url: String,
        },
    },
    { timestamps: true }
);

// :white_check_mark: Auto-generate slug from name before saving
categorySchema.pre("save", function () {
    if (this.isModified("name")) {
        this.slug = slugify(this.name, { lower: true, strict: true });
    }
    return
});

export const Category = mongoose.model("Category", categorySchema);

// export { Category }