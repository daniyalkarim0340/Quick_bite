import { z } from "zod";

export const PK_PHONE_REGEX = /^(\+92|0)(3\d{2}|42\d)\d{7}$/;

export const riderSchema = z.object({
  firstName: z
    .string()
    .min(1, "First name is required")
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name is too long")
    .regex(/^[a-zA-Z\s'-]+$/, "First name can only contain letters"),
  lastName: z
    .string()
    .min(1, "Last name is required")
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name is too long")
    .regex(/^[a-zA-Z\s'-]+$/, "Last name can only contain letters"),
  email: z
    .string()
    .min(1, "Email address is required")
    .email("Please enter a valid email — e.g. name@example.com"),
  phone: z
    .string()
    .min(1, "Phone number is required")
    .regex(
      PK_PHONE_REGEX,
      "Enter a valid Pakistani number — e.g. 03001234567 or +923001234567",
    ),
  address: z
    .string()
    .min(1, "Address is required")
    .min(5, "Please enter your full address"),
  vehicleType: z.enum(["Bicycle", "E-Bike", "Scooter"], {
    errorMap: () => ({ message: "Please select a vehicle type to continue" }),
  }),
  experience: z.enum(
    [
      "No experience",
      "Some experience",
      "Experienced driver",
      "Professional driver",
    ],
    {
      errorMap: () => ({ message: "Please select your experience level" }),
    },
  ),
  availability: z.enum(
    [
      "Weekends only",
      "Evenings only",
      "Part-time (20-30 hrs/week)",
      "Full-time (40+ hrs/week)",
      "Flexible schedule",
    ],
    {
      errorMap: () => ({ message: "Please select your availability" }),
    },
  ),
  bio: z.string().max(1000, "Bio must be under 1000 characters").optional(),
  agreedToTerms: z.literal(true, {
    errorMap: () => ({
      message: "You must accept the terms and privacy policy to continue",
    }),
  }),
});
