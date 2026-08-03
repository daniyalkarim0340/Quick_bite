import Router from "express";
import { role } from "../middlewares/roles.js"
import { authMiddleware } from "../middlewares/authmiddleware.js";
import { getDashboardData } from "../controller/dashbaordController.js";


const adminroute = Router();

adminroute.route('/dashboard/getdata').get(authMiddleware, role, getDashboardData)

export { adminroute };