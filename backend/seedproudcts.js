import mongoose from "mongoose";
import slugify from "slugify";
import { faker } from "@faker-js/faker";

import { Category } from "./models/categories.js";
import Product from "./models/productModel.js";

const MONGO_URI = "mongodb://127.0.0.1:27017/foodweb";

// 🔌 Connect DB
const connectDB = async () => {
    await mongoose.connect(MONGO_URI);
    console.log("✅ MongoDB Connected");
};

// 🍽️ 30 Real Categories
const categoryList = [
    "Pizza", "Burgers", "Biryani", "BBQ", "Fast Food",
    "Chinese", "Italian", "Desi", "Seafood", "Vegetarian",
    "Vegan", "Desserts", "Ice Cream", "Bakery", "Cakes",
    "Pastries", "Drinks", "Juices", "Smoothies", "Coffee",
    "Tea", "Breakfast", "Brunch", "Lunch", "Dinner",
    "Street Food", "Snacks", "Wraps & Rolls", "Grill", "Healthy Food"
];

// 🍔 Real food names mapping
const foodNames = {
    Pizza: ["Pepperoni Pizza", "Cheese Pizza", "BBQ Chicken Pizza", "Veggie Pizza"],
    Burgers: ["Zinger Burger", "Beef Burger", "Chicken Burger", "Cheese Burger"],
    Biryani: ["Chicken Biryani", "Beef Biryani", "Sindhi Biryani"],
    BBQ: ["Chicken Tikka", "Seekh Kebab", "Malai Boti"],
    Chinese: ["Chicken Chow Mein", "Manchurian", "Spring Rolls"],
    Italian: ["Pasta Alfredo", "Lasagna"],
    Desi: ["Daal Chawal", "Chicken Karahi", "Haleem"],
    Seafood: ["Grilled Fish", "Prawn Curry"],
    Desserts: ["Chocolate Cake", "Brownie", "Gulab Jamun"]
};

// 🌱 Seed Categories
const seedCategories = async () => {
    const categories = categoryList.map((name) => ({
        name,
        slug: slugify(name, { lower: true, strict: true }),
        description: `${name} items`,
        image: {
            public_id: faker.string.uuid(),
            secure_url: `https://source.unsplash.com/800x600/?food,${name}`
        },
    }));

    const inserted = await Category.insertMany(categories);

    console.log("✅ Categories Seeded");
    return inserted;
};

// 🍔 Generate Product
const generateProduct = (category) => {
    const useVariants = Math.random() > 0.6;

    const key = category.name.replace(/\s/g, "");
    const nameList = foodNames[key];

    const name = nameList
        ? nameList[Math.floor(Math.random() * nameList.length)]
        : faker.commerce.productName();

    const product = {
        name,
        description: faker.commerce.productDescription(),
        category: category._id,
        image: {
            public_id: faker.string.uuid(),
            secure_url: `https://source.unsplash.com/800x600/?food,${name}`
        },
    };

    // 🔀 variants OR simple product
    if (useVariants) {
        product.variants = ["small", "medium", "large"].map((size) => ({
            size,
            price: faker.number.int({ min: 200, max: 1500 }),
            stock: faker.number.int({ min: 1, max: 50 }),
        }));
    } else {
        product.price = faker.number.int({ min: 200, max: 3000 });
        product.stock = faker.number.int({ min: 1, max: 100 });
    }

    return product;
};

// 🚀 Seed 100K Products (BATCHED)
const seedProducts = async (categories) => {
    const TOTAL = 100000;
    const BATCH_SIZE = 5000;

    console.log("⏳ Seeding 100K products...");

    for (let i = 0; i < TOTAL; i += BATCH_SIZE) {
        const batch = [];

        for (let j = 0; j < BATCH_SIZE; j++) {
            const randomCategory =
                categories[Math.floor(Math.random() * categories.length)];

            batch.push(generateProduct(randomCategory));
        }

        await Product.insertMany(batch);

        console.log(`✅ Inserted: ${i + BATCH_SIZE} / ${TOTAL}`);
    }

    console.log("🎉 100K Products Inserted");
};

// 🧹 MAIN RUNNER (CLEAN + RESET DB)
const runSeeder = async () => {
    try {
        await connectDB();

        console.log("🧹 Cleaning database...");

        // 🔥 remove previous data
        await Product.deleteMany({});
        await Category.deleteMany({});

        console.log("🗑️ Old data removed");

        // 🌱 seed fresh categories
        const categories = await seedCategories();

        // 🍔 seed products
        await seedProducts(categories);

        console.log("🚀 Seeding Completed Successfully");

        process.exit();
    } catch (err) {
        console.error("❌ Error:", err);
        process.exit(1);
    }
};

runSeeder();