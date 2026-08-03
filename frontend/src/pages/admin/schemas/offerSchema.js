import { z } from "zod";

export const offerSchema = z
  .object({
    title: z
      .string()
      .min(2, "Title must be at least 2 characters")
      .max(100, "Title must be less than 100 characters"),

    description: z
      .string()
      .max(500, "Description must be less than 500 characters")
      .optional()
      .or(z.literal("")),

    products: z.array(z.string()).default([]),

    categories: z.array(z.string()).default([]),

    discountType: z.enum(["percentage", "fixed"], {
      required_error: "Select discount type",
    }),

    discountValue: z
      .union([z.string(), z.number()])
      .transform((val) => (typeof val === "string" ? parseFloat(val) : val))
      .pipe(
        z
          .number({
            required_error: "Discount value is required",
            invalid_type_error: "Discount value must be a number",
          })
          .min(0.01, "Discount must be at least 0.01")
      )
      .refine((val) => val > 0, "Discount value must be greater than 0"),

    startTime: z.string().min(1, "Start time is required"),

    endTime: z.string().min(1, "End time is required"),

    isActive: z.boolean().default(true),
  })
  .refine(
    (data) => data.products.length > 0 || data.categories.length > 0,
    {
      message: "Select at least one product or category",
      path: ["products"],
    }
  )
  .refine(
    (data) => {
      if (data.discountType === "percentage") {
        return data.discountValue <= 100;
      }
      return true;
    },
    {
      message: "Percentage cannot exceed 100%",
      path: ["discountValue"],
    }
  )
  .refine(
    (data) => {
      const start = new Date(data.startTime);
      const end = new Date(data.endTime);
      return end > start;
    },
    {
      message: "End time must be after start time",
      path: ["endTime"],
    }
  );

export const offerFormSchema = offerSchema;

// Update schema - all fields optional for partial updates
export const updateOfferFormSchema = z.object({
  title: z
    .string()
    .min(2, "Title must be at least 2 characters")
    .max(100, "Title must be less than 100 characters")
    .optional()
    .or(z.literal("")),

  description: z
    .string()
    .max(500, "Description must be less than 500 characters")
    .optional()
    .or(z.literal("")),

  products: z.array(z.string()).optional(),

  categories: z.array(z.string()).optional(),

  discountType: z.enum(["percentage", "fixed"]).optional(),

  discountValue: z
    .union([z.string(), z.number()])
    .transform((val) => (typeof val === "string" ? parseFloat(val) : val))
    .pipe(z.number().min(0, "Discount cannot be negative").optional())
    .optional(),

  startTime: z.string().optional().or(z.literal("")),

  endTime: z.string().optional().or(z.literal("")),

  isActive: z.boolean().optional(),
});

