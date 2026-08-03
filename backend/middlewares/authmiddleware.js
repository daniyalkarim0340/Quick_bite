import AsyncHandler from 'express-async-handler'
import { User } from '../models/users.js';
import jwt from 'jsonwebtoken';
import { CustomError } from '../handlers/CustomError.js';
const authMiddleware = AsyncHandler(async (req, res, next) => {

    const authHeader = req.headers.authorization ? req.headers.authorization.split(' ')[1] : null;

    if (!authHeader) {
        return next(new CustomError(401, 'Unauthorized, no token provided'))
    }

    const decoded = jwt.verify(authHeader, process.env.JWT_ACCESS_SECRET)
    if (!decoded) {
        return next(new CustomError(401, 'Unauthorized, invalid token'))
    }

    const userid = decoded.userid
    if (!userid) {
        return next(new CustomError(401, 'Unauthorized, invalid token'))
    }


    const user = await User.findById(userid).select('-password -refreshToken')
    if (!user) {
        return next(new CustomError(401, 'Unauthorized, user not found'))
    }

    // Block suspended users from performing any action (admins are exempt)
    if (user.isBlocked && user.role !== 'admin') {
        return next(new CustomError(403, 'Your account has been suspended. Please contact support.'))
    }

    req.user = user;
    next();

})

export { authMiddleware }