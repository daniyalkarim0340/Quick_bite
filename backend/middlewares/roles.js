import AsyncHandler from "express-async-handler"
import { CustomError } from "../handlers/CustomError.js";

const role = AsyncHandler(async (req, res, next) => {
    const user = req.user

    if (!user) {
        return next(new CustomError(401, 'Unauthorized, user not found'))
    }

    if (user.role !== "admin") {
        return next(new CustomError(403, 'Access denied. Admin only.'))
    }
    next()
})

export { role }