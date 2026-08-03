import { z } from "zod";
// Pakistani mobile regex:
//   Local  : 03XX-XXXXXXX  → starts with 0, then 3XX, then 7 digits  = 11 chars
//   Intl   : +923XX-XXXXXXX → starts with +92, then 3XX, then 7 digits = 13 chars
// Covers Jazz (030x), Zong (031x), Warid (032x), Ufone (033x),
//         Telenor (034x), other 03xx, and SCO (042x)
const PK_PHONE_REGEX = /^(\+92|0)(3\d{2}|42\d)\d{7}$/;

export const partnerSchema = z.object({

  businessName: z.string().min(2, "Business name must be at least 2 characters"),

  contactName: z.string().min(2, "Contact name is required"),

  email: z.string().email("Invalid email address"),

  phone: z.string().min(10, "Please enter a valid phone number").regex(PK_PHONE_REGEX, "Invalid Pakistani phone number"),

  message: z.string().optional(),

});