import mongoose from 'mongoose';
import { User } from './models/users.js';
import dotenv from 'dotenv';
dotenv.config();
const MONGO_URI = process.env.MONGO_URI

const adminData = {
    name: 'Admin',
    email: 'admin@gmail.com',
    password: 'Admin@123',
    role: 'admin',
    isVerified: true,
    provider: 'local',
};
const seedAdmin = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('✅ Connected to MongoDB');

        const existing = await User.findOne({ email: adminData.email });

        if (existing) {
            console.log('⚠️  Admin already exists:', existing.email);
            process.exit(0);
        }

        const admin = new User(adminData);
        await admin.save(); // password auto-hashed via pre('save') hook

        console.log('🎉 Admin seeded successfully!');
        console.log('──────────────────────────────');
        console.log('  Email   :', adminData.email);
        console.log('  Password:', adminData.password);
        console.log('  Role    :', adminData.role);
        console.log('  Verified:', adminData.isVerified);
        console.log('──────────────────────────────');

        process.exit(0);
    } catch (err) {
        console.error('❌ Seeding failed:', err.message);
        process.exit(1);
    }
};

seedAdmin();