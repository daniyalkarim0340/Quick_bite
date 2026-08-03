import * as z from 'zod'

const resetPasswordSchema = z.object({
    newPassword: z.string().trim().min(6, 'Password must be at least 6 characters long').max(100, 'Password must be at most 100 characters long'),
})

export { resetPasswordSchema }
