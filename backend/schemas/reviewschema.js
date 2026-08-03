import { z } from 'zod';

const reviewZodSchema = z.object({
  // We no longer validate user or image here because they come from 
  // the auth middleware/User model, not the request body.

  location: z
    .string()
    .max(100, "Location name is too long")
    .optional()
    .default(""),

  // rating: using coerce.number() handles cases where the 
  // frontend sends the number as a string "5"
  rating: z.coerce
    .number()
    .min(1, "Rating must be at least 1")
    .max(5, "Rating cannot exceed 5"),

  comment: z
    .string()
    .min(5, "Comment must be at least 5 characters long")
    .max(1000, "Comment is too long"),

  // Optional: If you want to allow a custom date from the frontend, 
  // otherwise Mongoose handles the default.
  reviewDate: z.coerce.date().optional(),
});

export default reviewZodSchema;