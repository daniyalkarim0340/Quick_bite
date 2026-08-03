import { CustomError } from "../handlers/CustomError.js";
import AsyncHandler from "express-async-handler";
import { User } from "../models/users.js";
import { Apifeature } from "../utils/apiFeatures.js";

const getAllUsers = AsyncHandler(async (req, res, next) => {
    const querystr = req.query;
    const allowedFields = ["name", "email"];

    const baseFilter = { role: { $ne: "admin" } };

    // 1. Build a count query BEFORE pagination (same filters, no skip/limit)
    const countFeature = new Apifeature(User.find(baseFilter), querystr, allowedFields);
    const totalUsers = await countFeature
        .filter()
        .search()
        .query.countDocuments(); // just count, no paginate()

    // 2. Build the actual paginated query
    const apiFeatureobj = new Apifeature(User.find(baseFilter), querystr, allowedFields);
    const users = await apiFeatureobj  // fix: lowercase 'users'
        .filter()
        .sort()
        .search()
        .paginate()
        .query;


    // 3. GET GLOBAL STATS (This is what was missing)
    // We run these in parallel for better performance
    const [totalCount, activeCount, blockedCount] = await Promise.all([
        User.countDocuments({ role: { $ne: "admin" } }),
        User.countDocuments({ role: { $ne: "admin" }, isBlocked: false }),
        User.countDocuments({ role: { $ne: "admin" }, isBlocked: true }),
    ]);


    // 4. Send total + current page info so frontend can render pagination
    const limit = parseInt(querystr.limit) || 10;
    const page = parseInt(querystr.page) || 1;

    res.status(200).json({
        success: true,
        data: users,
        stats: {
            total: totalCount,
            active: activeCount,
            blocked: blockedCount
        },
        pagination: {
            total: totalUsers,
            page: page,
            limit: limit,
            totalPages: Math.ceil(totalUsers / limit),
            hasNextPage: page < Math.ceil(totalUsers / limit),
            hasPrevPage: page > 1,
        }
    });
});


const blockedUsers = AsyncHandler(async (req, res, next) => {
    const users = await User.findById(req.params.id);
    if (!users) {
        next(new CustomError(404, "No users found"))
    }
    users.isBlocked = true;
    await users.save();
    res.status(200).json({
        success: true,
        data: users
    })
})


const activeUsers = AsyncHandler(async (req, res, next) => {
    const users = await User.findById(req.params.id);
    if (!users) {
        next(new CustomError(404, "No users found"))
    }
    users.isBlocked = false;
    await users.save();
    res.status(200).json({
        success: true,
        data: users
    })
})

const deleteUsers = AsyncHandler(async (req, res, next) => {
    const users = await User.findById(req.params.id);
    if (!users) {
        return next(new CustomError(404, "No users found"))
    }
    await users.deleteOne();
    res.status(200).json({
        success: true,
        data: users
    })
})

export { getAllUsers, blockedUsers, activeUsers, deleteUsers }