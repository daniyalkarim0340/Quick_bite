import { Router } from 'express';
import { schemaValidation } from '../middlewares/schemaValidation.js';
import { userRegisterSchema } from '../schemas/userregister.js';
import { login, registerUser, verifyEmail, forgotpassword, resetpassword, refreshtoken, googleRedirect, logout } from '../controller/authController.js';
import { loginSchema } from '../schemas/login.js';
import { forgotPasswordSchema } from '../schemas/forgotPassword.js';
import { resetPasswordSchema } from '../schemas/resetPasswordschema.js';
import { googlePassport } from '../config/passport.js';
import { authMiddleware } from '../middlewares/authmiddleware.js';
import dotenv from 'dotenv'

dotenv.config()

const authRouter = Router();

//register route
authRouter.route('/register').post(schemaValidation(userRegisterSchema), registerUser)
authRouter.route('/verify/:token').get(verifyEmail)
authRouter.route('/login').post(schemaValidation(loginSchema), login)
authRouter.route('/forgotpassword').post(schemaValidation(forgotPasswordSchema), forgotpassword)
authRouter.route('/resetpassword/:token').post(schemaValidation(resetPasswordSchema), resetpassword)
authRouter.route('/refreshtoken').post(refreshtoken)
authRouter.route('/logout').post(authMiddleware, logout)
//login with google route
authRouter.route('/google').get(googlePassport.authenticate('google', { scope: ['profile', 'email'] }))
//callback route for google login


authRouter.route('/google/callback').get(
    googlePassport.authenticate('google', {
        failureRedirect: `${process.env.BACKEND_URL || 'http://localhost:5173'}/auth/failure`,
        session: false,
    }),
    googleRedirect
)
export default authRouter