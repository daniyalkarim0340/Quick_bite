// schemas/postalCodeSchema.js
import { z } from "zod";

export const postalCodeSchema = z.object({
  code: z.string().min(5, "Postal code must be at least 5 characters").optional(),
  postal_code: z.string().min(5, "Postal code must be at least 5 characters").optional()
})
.refine((data) => !!data.code || !!data.postal_code, {
  message: "Postal code is required",
  path: ["postal_code"]
})
