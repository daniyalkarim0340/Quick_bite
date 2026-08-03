import * as zod from "zod";

export const changePasswordSchema = zod.object({
    currentPassword: zod.string().min(6, "Current password must be at least 6 characters"),
    newPassword: zod.string().min(6, "New password must be at least 6 characters")

})


