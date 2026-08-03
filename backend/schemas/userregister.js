import * as z from 'zod'

const userRegisterSchema = z.object({
    name: z.string().trim().min(3, ' name must be atleast 3 chars long ').max(50, 'name must be atmost 50 chars long'),
    email: z.email(),
    password: z.string().trim().min(6, 'password must be atleast 6 chars long').max(100, 'password must be atmost 100 chars long'),
})

export { userRegisterSchema }