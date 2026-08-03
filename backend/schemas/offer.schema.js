import * as z from "zod";

const dateFromLocalString = z.preprocess((value) => {
  if (typeof value === "string") {
    const date = new Date(value);
    return isNaN(date.getTime()) ? value : date;
  }
  return value;
}, z.date());

export const createOfferSchema = z
  .object({
    title: z
      .string()
      .min(2, "Title must be at least 2 characters")
      .max(100, "Title must be less than 100 characters"),

    description: z
      .string()
      .max(500, "Description must be less than 500 characters")
      .optional(),

    // Specific products
    products: z
      .array(z.string().min(1, "Product ID is required"))
      .default([]),

    // Categories (all products in these categories get the offer)
    categories: z
      .array(z.string().min(1, "Category ID is required"))
      .default([]),

    discountType: z.enum(["percentage", "fixed"], {
      required_error: "Select discount type",
    }),

    discountValue: z
      .number({
        required_error: "Discount value is required",
        invalid_type_error: "Discount value must be a number",
      })
      .min(0, "Discount cannot be negative")
      .refine((val) => val > 0, "Discount value must be greater than 0"),

    startTime: dateFromLocalString
      .refine((date) => {
        // Allow times within last 5 minutes (account for network delays)
        const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
        return date >= fiveMinutesAgo;
      }, "Start time cannot be more than 5 minutes in the past"),

    endTime: dateFromLocalString,

    isActive: z.boolean().default(true),
  })
  .refine((data) => new Date(data.endTime) > new Date(data.startTime), {
    message: "End time must be after start time",
    path: ["endTime"],
  })
  .refine(
    (data) => data.products.length > 0 || data.categories.length > 0,
    {
      message: "Select at least one product or one category",
      path: ["products"],
    }
  )
  .refine(
    (data) => {
      if (data.discountType === "percentage" && data.discountValue > 100) {
        return false;
      }
      return true;
    },
    {
      message: "Percentage discount cannot exceed 100%",
      path: ["discountValue"],
    }
  );


export const updateOfferSchema = z.object({
  title: z.string().min(2).max(100).optional(),
  description: z.string().max(500).optional(),
  products: z.array(z.string()).optional(),
  categories: z.array(z.string()).optional(),
  discountType: z.enum(["percentage", "fixed"]).optional(),
  discountValue: z.number().min(0).optional(),
  startTime: dateFromLocalString.optional(),
  endTime: dateFromLocalString.optional(),
  isActive: z.boolean().optional(),
});