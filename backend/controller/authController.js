import AsyncHandler from 'express-async-handler';
import { User } from '../models/users.js';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { CustomError } from '../handlers/CustomError.js';
import { cookieOption } from '../utils/cookieOption.js';
import { generateAccessToken, generateRefreshToken } from '../utils/generateTokens.js';
import eventBus from '../events/eventBus.js';
import { USER_EVENTS } from '../events/eventConstant.js';
import dotenv from 'dotenv'

dotenv.config()

const registerUser = AsyncHandler(async (req, res, next) => {


    const { name, email, password } = req.body;

    //check if user already exists
    const userExists = await User.findOne({ email })

    if (userExists) {
        return next(new CustomError(400, 'User already exists with this email'))
    }

    //generate the verify token and expiry (1 hour from now)
    const verifyToken = crypto.randomBytes(32).toString('hex');
    const verifyTokenExpiry = Date.now() + 60 * 60 * 1000; // 1 hour in ms
    console.log(verifyToken);

    //create new user
    const user = await User.create({
        name,
        email,
        password,
        verifyToken,
        verifyTokenExpiry
    })

    console.log("user", user);



    if (!user) {
        return next(new CustomError(500, 'Failed to create user'))
    }

    //emit event to send verification email asynchronously

    res.status(201).json({
        message: 'User registered successfully and send the verification email',
        user: {
            name: user.name,
            email: user.email,
        }
    })
    eventBus.emit(USER_EVENTS.USER_REGISTER, user)
})

const verifyEmail = AsyncHandler(async (req, res, next) => {
    const { token } = req.params;

    //find the user with the provided token and check if it's not expired
    const user = await User.findOne({
        verifyToken: token,
        verifyTokenExpiry: { $gt: Date.now() } // check if token is not expired
    })

    if (!user) {
        return next(new CustomError(400, 'Invalid or expired verification token'))
    }

    //update the user's verification status
    user.isVerified = true;
    user.verifyToken = null;
    user.verifyTokenExpiry = null;
    await user.save();
    console.log(user.isVerified);


    res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:5173'}/login`)
})

const login = AsyncHandler(async (req, res, next) => {

    const { email, password } = req.body;

    const user = await User.findOne({ email })

    if (!user) {
        return next(new CustomError(400, 'Invalid email or password'))
    }

    //check if the user is verified
    if (user.isVerified === false) {
        return next(new CustomError(400, 'Please verify your email before logging in'))
    }

    // check if the user is blocked
    if (user.isBlocked) {
        return next(new CustomError(403, 'Your account has been suspended. Please contact support.'))
    }

    //check if the password is correct
    const isPasswordCorrect = await user.comparePassword(password)

    if (!isPasswordCorrect) {
        return next(new CustomError(400, 'Invalid email or password'))
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);



    user.refreshToken = [{ token: refreshToken, createdAt: new Date() }]
    await user.save({ validateBeforeSave: false })


    
    res.cookie('refreshToken', refreshToken, cookieOption)
        .status(200).json({
            message: 'Login successful',
            user: {
                role: user.role,
                name: user.name,
                email: user.email,
                currency: user.Currency,
                profileImage: user.profileImage
            },
            accessToken
        })

})

const forgotpassword = AsyncHandler(async (req, res, next) => {

    const { email } = req.body;

    const user = await User.findOne({ email })

    if (!user) {
        return next(new CustomError(400, 'User with this email does not exist'))
    }

    //generate reset token and expiry (1 hour from now)
    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetTokenExpiry = Date.now() + 60 * 60 * 1000; // 1 hour in ms

    user.resetPasswordToken = resetToken;
    user.resetPasswordExpiry = resetTokenExpiry;
    await user.save({ validateBeforeSave: false })

    const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/resetpassword/${resetToken}`

    res.status(200).json({
        message: 'Password reset email sent successfully'
    })

    eventBus.emit(USER_EVENTS.USER_FORGOT_PASSWORD, { user, resetUrl })
})

const resetpassword = AsyncHandler(async (req, res, next) => {
    const { token: rawToken } = req.params;
    const token = rawToken?.trim();

    const user = await User.findOne({
        resetPasswordToken: token,
        resetPasswordExpiry: { $gt: Date.now() } // check if token is not expired
    })

    if (!user) {
        return next(new CustomError(400, 'Invalid or expired password reset token'))
    }

    const { newPassword } = req.body;
    user.password = newPassword;
    user.resetPasswordToken = null;
    user.resetPasswordExpiry = null;
    await user.save({ validateBeforeSave: false });

    res.status(200).json({
        message: 'Password reset successful'
    })

})

const refreshtoken = AsyncHandler(async (req, res, next) => {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
        return next(new CustomError(401, 'No refresh token provided'))
    }

    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET)
    console.log(decoded);

    if (!decoded.userid) {
        return next(new CustomError(401, 'Invalid refresh token'))
    }
    //the tokens from frontnend is sotre in db then create a  new accesstoken
    const user = await User.findOne({ 'refreshToken.token': refreshToken })
    if (!user) {
        return next(new CustomError(401, 'Refresh token does not exist'))
    }

    // prevent a blocked user from silently obtaining a new access token
    if (user.isBlocked) {
        return next(new CustomError(403, 'Your account has been suspended. Please contact support.'))
    }

    const newaccesstoken = generateAccessToken(user)

    res.status(200).json({
        message: 'Access token refreshed successfully',
        accesstoken: newaccesstoken,
        user: {
            name: user.name,
            email: user.email,
            role: user.role,
            currency: user.Currency,
            profileImage: user.profileImage
        }
    })
})

const googleRedirect = AsyncHandler(async (req, res, next) => {

    try {
        const user = req.user;

        const accessToken = generateAccessToken(user);
        const refreshToken = generateRefreshToken(user);

        user.refreshToken = [{ token: refreshToken, createdAt: Date.now() }]
        await user.save({ validateBeforeSave: false })

        res.cookie('refreshToken', refreshToken, cookieOption)
        res.redirect(`${process.env.FRONTEND_URL}/auth/success?accessToken=${accessToken}`)
    } catch (error) {
        res.redirect(`${process.env.FRONTEND_URL}/auth/failure?error=${encodeURIComponent('Google authentication failed')}`)
    }
})

const logout = AsyncHandler(async (req, res, next) => {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
        return next(new CustomError(401, 'No refresh token provided'))
    }

    const user = await User.findOne({ 'refreshToken.token': refreshToken })
    if (!user) {
        return next(new CustomError(401, 'Refresh token does not exist'))
    }

    user.refreshToken = [];
    await user.save({ validateBeforeSave: false })

    res.clearCookie('refreshToken', cookieOption)
        .status(200).json({
            message: 'Logout successful'
        })

})

export { registerUser, verifyEmail, login, forgotpassword, resetpassword, refreshtoken, googleRedirect, logout }