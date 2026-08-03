import {
    getTotalOrders,
    getTotalProducts,
    getTotalUsers,
} from "./statsController.js";

import {
    getRecentOrders,
    getTopSellingProducts,
    getLowStockProducts,
} from "../utils/dashbaordHelpers.js";

// GET /api/admin/dashboard
const getDashboardData = async (req, res) => {
    try {
        const [
            totalOrders,
            totalProducts,
            totalUsers,
            recentOrders,
            topSellingProducts,
            lowStockProducts,
        ] = await Promise.all([
            getTotalOrders(),
            getTotalProducts(),
            getTotalUsers(), 
            getRecentOrders(),
            getTopSellingProducts(),
            getLowStockProducts(),
        ]);

        return res.status(200).json({
            success: true,
            data: {
                stats: {
                    totalOrders,
                    totalProducts,
                    totalUsers,
                },
                recentOrders,
                topSellingProducts,
                lowStockProducts,
            },
        });
    } catch (error) {
        console.error("Dashboard error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch dashboard data",
            error: error.message,
        });
    }
};

export { getDashboardData };