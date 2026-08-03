// schemas/postalCodeSchema.js
import { z } from "zod";

export const postalCodeSchema = z.object({
  postal_code: z
    .string()
    .min(1, "Postal code is required")
    .regex(/^\d+$/, "Postal code must be numbers only"),
});