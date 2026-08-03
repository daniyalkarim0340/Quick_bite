import * as z from 'zod'

const loginSchema = z.object({
    email: z.string().trim().email('Enter a valid email address'),
    password: z.string().trim().min(6, 'password must be atleast 6 chars long').max(100, 'password must be atmost 100 chars long'),
})

export { loginSchema }