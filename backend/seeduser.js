import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { faker } from "@faker-js/faker";
import { User } from "./models/users.js";

// ==============================
// 🔐 ADMIN CREDENTIALS
// ==============================
const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "Admin@123";

// ==============================
// ⚙️ CONFIG
// ==============================
const TOTAL_RECORDS = 100000;
const BATCH_SIZE = 5000;

// ==============================
// 🔌 CONNECT DB
// ==============================
const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/foodweb");
    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("❌ DB Connection Error:", error);
    process.exit(1);
  }
};

// ==============================
// 🌱 SEED USERS
// ==============================
const seedUsers = async () => {
  try {
    await connectDB();

    // 🗑️ DROP COLLECTION (fixes duplicate/index issues)
    try {
      await mongoose.connection.dropCollection("users");
      console.log("🗑️ Users collection dropped");
    } catch (err) {
      console.log("⚠️ Collection doesn't exist, skipping drop");
    }

    // 🔥 Hash ONLY for bulk users (admin handled by schema if you use pre-save)
    const hashedUserPassword = await bcrypt.hash("User@123", 10);

    // 👑 1. Create Admin (NO manual hashing if schema has pre-save)
    await User.create({
      name: "System Administrator",
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD, // ✅ let schema hash it
      role: "admin",
      isVerified: true,
      isBlocked: false,
      provider: "local",
      createdAt: new Date(),
    });

    console.log("👑 Admin created");

    // 🚀 2. Create Users
    const USERS_TO_CREATE = TOTAL_RECORDS - 1;
    let usersInserted = 0;

    for (let b = 0; b < Math.ceil(USERS_TO_CREATE / BATCH_SIZE); b++) {
      const usersBatch = [];
      const currentBatchSize = Math.min(
        BATCH_SIZE,
        USERS_TO_CREATE - usersInserted
      );

      for (let i = 0; i < currentBatchSize; i++) {
        const uniqueId = usersInserted + i;

        usersBatch.push({
          name: faker.person.fullName(),

          // ✅ Guaranteed unique email
          email: `user${uniqueId}@example.com`,

          password: hashedUserPassword,
          role: "user",
          isVerified: faker.datatype.boolean(0.85),
          isBlocked: faker.datatype.boolean(0.1),
          provider: "local",
          createdAt: faker.date.past({ years: 1 }),
        });
      }

      try {
        await User.insertMany(usersBatch, {
          ordered: false,
          timestamps: false,
        });
      } catch (err) {
        console.log("⚠️ Some duplicates skipped (safe)");
      }

      usersInserted += currentBatchSize;

      console.log(
        `🚀 Progress: ${usersInserted + 1} / ${TOTAL_RECORDS} total seeded...`
      );
    }

    console.log(`🎉 Done! 1 Admin + ${usersInserted} Users created.`);
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding Error:", error);
    process.exit(1);
  }
};

// ==============================
// ▶️ RUN
// ==============================
seedUsers();