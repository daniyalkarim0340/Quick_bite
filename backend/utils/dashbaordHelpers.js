import Order from '../models/orderModel.js'
import Product from '../models/productModel.js'

export const getRecentOrders = async () => {
    return await Order.find()
        .sort({ createdAt: -1 })
        .limit(10)
        .populate("user", "name email")
        .select("user items totalAmount status createdAt");
};

export const getTopSellingProducts = async () => {
    return await Order.aggregate([
        { $match: { status: "delivered" } },
        { $unwind: "$items" },
        {
            $group: {
                _id: "$items.product",
                name:      { $first: "$items.name" },
                image:     { $first: "$items.image" },
                totalSold: { $sum: "$items.quantity" },
            },
        },
        { $sort: { totalSold: -1 } },
        { $limit: 5 },
    ]);
};

export const getLowStockProducts = async () => {
    return await Product.find({
        $or: [
            { "variants.0": { $exists: false }, stock: { $lte: 5 } },
            { "variants.stock": { $lte: 5 } },
        ],
    }).select("name category image stock variants")
      .limit(5); // ✅ this was missing — was loading everything
};