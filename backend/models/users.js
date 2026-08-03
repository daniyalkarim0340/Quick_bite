import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { CustomError } from '../handlers/CustomError.js';

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: function () {
                return this.provider === 'manual';
            },
            minlength: [3, 'Name must be at least 3 characters long'],
            maxlength: [50, 'Name must be less than 50 characters long'],
            trim: true
        },
        email: {
            type: String,
            required: function () {
                return this.provider === 'manual';
            },
            unique: true,
            trim: true,
            match: [/\S+@\S+\.\S+/, 'Please use a valid email address']
        },
        password: {
            type: String,
            required: function () {
                return this.provider === 'manual';
            },
            minlength: [6, 'Password must be at least 6 characters long'],
            maxlength: [100, 'Password must be less than 100 characters long'],
            trim: true
        },
        isVerified: { type: Boolean, default: false },
        verifyToken: { type: String, default: null },
        verifyTokenExpiry: { type: Date, default: null },
        resetPasswordToken: { type: String, default: null },
        resetPasswordExpiry: { type: Date, default: null },
        refreshToken: [
            {
                token: {
                    type: String,
                },
                createdAt: {
                    type: Date
                }
            }
        ],
        googleId: { type: String, default: null },
        provider: { type: String, enum: ['local', 'google'], default: 'local' },
        profileImage: {
            public_url: {
                type: String, default: null
            }, secure_url: {
                type: String,
                default: null
            }
        },
        role: {
            type: String,
            enum: ['user', 'admin'],
            default: 'user'
        },
        isBlocked: {
            type: Boolean,
            default: false,   // everyone starts as active
        },
        Currency: {
            type: String,
            enum: ['USD', 'EUR', 'GBP', 'JPY', 'AUD', 'CAD', 'CHF', 'CNY', 'SEK', 'NZD', 'PKR'],
            default: 'PKR'
        }
    },

    { timestamps: true }
);

userSchema.pre('save', async function () {
    if (!this.isModified('password')) {
        return;
    }
    try {
        this.password = await bcrypt.hash(this.password, 10);
    } catch (error) {
        return CustomError(500, 'Error hashing password')
    }
});

userSchema.methods.comparePassword = async function (Password) {
    return bcrypt.compare(Password, this.password);
};

const User = mongoose.model('User', userSchema);

export { User };
