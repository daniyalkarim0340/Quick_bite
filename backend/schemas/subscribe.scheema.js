import * as z from "zod";



const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const subscribeSchema = z.object({
  email: z
    .string()
    .email("Invalid email format")
    .regex(emailRegex, "Email regex validation failed"),
});


export { subscribeSchema };