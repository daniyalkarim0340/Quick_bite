import { Router } from "express";
import { authMiddleware } from "../middlewares/authmiddleware.js";
import { role } from "../middlewares/roles.js";
import {
  trackOrder,
  getMyOrders,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  updateOrder,
  deleteOrder,
  createOrder,
  markOrderPaid,
  adminCreateOrder,
} from "../controller/orderController.js";

const OrderRouter = Router();

// :white_check_mark: FIX: No authMiddleware — tracking is public (anyone with trackingId can check)
OrderRouter.get("/track/:trackingId", trackOrder);

// Customer routes (logged-in user)
OrderRouter.get("/my-orders", authMiddleware, getMyOrders);
OrderRouter.post("/", authMiddleware, createOrder);
OrderRouter.post("/admin-create", authMiddleware, role, adminCreateOrder); // Admin-only order creation
OrderRouter.post("/:orderId/mark-paid", authMiddleware, markOrderPaid);
// Admin routes
// Admin routes
OrderRouter.get("/", authMiddleware, role, getAllOrders);
OrderRouter.get("/:orderId", authMiddleware, getOrderById); // allow users to get their own order
OrderRouter.patch("/:orderId", authMiddleware, role, updateOrder);
OrderRouter.patch("/:orderId/status", authMiddleware, role, updateOrderStatus);
OrderRouter.delete("/:orderId", authMiddleware, role, deleteOrder);

export { OrderRouter };