import mongoose from "mongoose";
import dotenv from "dotenv";
import Review from "./models/customerreview.model.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

// 🌱 Sample reviews data
const reviewData = [
  {
    user: "69df4a8ec7b7b9661f55ba80",
    location: "South London",
    rating: 1,
    comment:
      "Absolutely amazing experience! The food arrived hot, fresh, and perfectly packed. Delivery was super fast and the taste was beyond expectations. I will definitely order again from this restaurant because everything was just perfect.",
    reviewDate: new Date("2023-09-24"),
  },
  {
    user: "69df4a8ec7b7b9661f55ba82",
    location: "New York",
    rating: 4,
    comment:
      "The food was really tasty and well-cooked. I loved the flavors and portion size. However, delivery took a bit longer than expected. Overall, a very good experience and I would recommend it to others.",
    reviewDate: new Date("2023-10-01"),
  },
  {
    user: "69df4a8ec7b7b9661f55ba84",
    location: "Dubai",
    rating: 5,
    comment:
      "One of the best food delivery experiences I’ve ever had. The quality was outstanding, packaging was neat, and everything tasted fresh. Truly a premium service that exceeded my expectations.",
    reviewDate: new Date("2023-10-10"),
  },
  {
    user: "69df4a8ec7b7b9661f55ba86",
    location: "London",
    rating: 3,
    comment:
      "Food was average, nothing special but still acceptable. The packaging could be improved and the taste was okay. Not bad for a quick meal but I expected slightly better quality.",
    reviewDate: new Date("2023-10-15"),
  },
  {
    user: "69df4a8ec7b7b9661f55ba87",
    location: "Karachi",
    rating: 5,
    comment:
      "Incredible taste and excellent service! Everything from ordering to delivery was smooth. The food was delicious and felt freshly made. Highly recommended for anyone who loves good food.",
    reviewDate: new Date("2023-11-01"),
  },
];

const seedReviews = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Optional: clear old reviews
    await Review.deleteMany();
    console.log("🧹 Old reviews cleared");

    // Insert new reviews
    await Review.insertMany(reviewData);

    console.log("🎉 Reviews seeded successfully!");
    console.log("──────────────────────────────");
    console.log("Total Reviews:", reviewData.length);
    console.log("──────────────────────────────");

    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding failed:", err.message);
    process.exit(1);
  }
};

seedReviews();