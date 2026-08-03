import {z} from "zod";
const trackSchema = z.object({
  orderId: z.string().min(1, "Order ID is required"), // required
  contact: z
    .string()
    .optional()
    .refine(
      (val) =>
        !val ||
        /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(val) || // email
        /^\+?\d{7,15}$/.test(val), // phone
      "Contact must be a valid email or phone"
    ),
});
export default trackSchema;
