import asyncHandler from 'express-async-handler';
import Order from '../models/orderModel.js'
import Product from '../models/productModel.js';
import { User } from '../models/users.js';

// plain functions — no req/res, just return the value
const getTotalOrders = async () => await Order.countDocuments();
const getTotalProducts = async () => await Product.countDocuments();
const getTotalUsers = async () => await User.countDocuments({ role: { $ne: "admin" } });

// one single route handler with Promise.all
const getDashboardStats = asyncHandler(async (req, res) => {
    const [totalOrders, totalProducts, totalUsers] = await Promise.all([
        getTotalOrders(),
        getTotalProducts(),
        getTotalUsers(), // already excludes admins via getTotalUsers()
    ]);

    res.json({
        success: true,
        totalOrders,
        totalProducts,
        totalUsers,
    });
});

export { getTotalOrders, getTotalProducts, getTotalUsers, getDashboardStats };