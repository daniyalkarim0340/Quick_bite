import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import passport from "passport";
import { User } from "../models/users.js";
import dotenv from 'dotenv';

dotenv.config();

const CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const CALLBACK_URL = process.env.GOOGLE_CALLBACK;

const googlePassport = passport.use(
    new GoogleStrategy({
        clientID: CLIENT_ID,
        clientSecret: CLIENT_SECRET,
        callbackURL: CALLBACK_URL,
    },
        async (accessToken, refreshToken, profile, done) => {
            try {
                const user = await User.findOne({
                    $or: [
                        { googleId: profile.id },
                        { email: profile.emails[0].value }
                    ]
                });

                if (user) {
                    if (!user.googleId) {
                        user.googleId = profile.id;
                        user.provider = "google";
                        await user.save({ validateBeforeSave: false });
                    }
                    return done(null, user);
                } else {
                    const newUser = await User.create({
                        name: profile.displayName,
                        email: profile.emails[0].value,
                        googleId: profile.id,
                        provider: "google"
                    })
                    return done(null, newUser);
                }
            } catch (error) {
                done(error, null);
            }
        })
);

export { googlePassport };