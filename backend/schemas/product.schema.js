import { z } from "zod";

// Variant schema
const variantSchema = z.object({
  size: z.enum(["small", "medium", "large", "extra-large"]),
  price: z.number().optional(),
  stock: z.number().optional(),
});

const nonNegativeNumberFromString = z.preprocess((value) => {
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed === "" ? undefined : Number(trimmed);
  }
  return value;
}, z.number().min(0, "Value must be 0 or greater").optional());

// Preprocess variants field to handle JSON string from FormData
const variantsPreprocess = z.preprocess((value) => {
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      // Filter out empty variants and convert string numbers to actual numbers
      return parsed.filter(variant => 
        variant && (variant.size || variant.price || variant.stock)
      ).map(variant => ({
        ...variant,
        price: variant.price ? Number(variant.price) : undefined,
        stock: variant.stock ? Number(variant.stock) : undefined
      }));
    } catch (error) {
      return undefined;
    }
  }
  return value;
}, z.array(variantSchema).optional());

// Main product schema
export const productSchema = z.object({
  name: z.string().min(1, "Name is required").trim(),
  description: z.string().min(1, "Description is required").trim(),
  category: z.string().min(1, "Category is required").trim(),
  // image: z.min(1, "Image URL is required").trim(),

  // Price and stock are required if variants are empty or not present
  price: nonNegativeNumberFromString.optional(),
  stock: nonNegativeNumberFromString.optional(),

  variants: variantsPreprocess,
  existingImages: z.string().optional(),
}).refine(
  (data) => {
    // If variants are not provided or empty, price and stock must exist
    if (!data.variants || data.variants.length === 0) {
      return data.price !== undefined && data.stock !== undefined;
    }
    return true;
  },
  {
    message: "Price and stock are required if no variants are provided",
    path: ["price", "stock"],
  }
);