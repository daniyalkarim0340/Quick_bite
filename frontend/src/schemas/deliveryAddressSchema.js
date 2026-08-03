import { z } from "zod";

const deliveryAddressSchema = z.object({
  street: z
    .string()
    .trim()
    .min(5, "Street address must be at least 5 characters"),
  city: z.string().trim().min(2, "City is required"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s-]{7,15}$/, "Enter a valid phone number"),
});



export { deliveryAddressSchema };
