import Order from "../models/orderModel.js";
import Product from "../models/productModel.js";
import Offer from "../models/offer.model.js"
import { User } from "../models/users.js";
import { validateAddress, buildItemsList } from "../helpers/orderHelpers.js"
import { CustomError } from "../handlers/CustomError.js";
import { notifyOrder } from "../socket/notify.js";

const DEFAULT_DELIVERY_FEE = 250;


export const createOrder = async (req, res) => {

  const { items, deliveryAddress, paymentMethod, deliveryFee } = req.body;

  const address = validateAddress(deliveryAddress);
  const { verifiedItems, totalAmount } = await buildItemsList(items, true); // offers ON
  const fee = Number(deliveryFee) || DEFAULT_DELIVERY_FEE;

  const order = await Order.create({
    trackingId: `ORD-${Date.now()}`,
    user: req.user._id,
    items: verifiedItems,
    totalAmount: totalAmount + fee,
    deliveryFee: fee,
    currency: req.user?.Currency || "PKR",
    deliveryAddress: address,
    paymentMethod,
  });

  if (!order) {
    return CustomError(500, "Failed to create order. Please try again.");
  }
  notifyOrder("created", order);
  res.status(201).json({ success: true, order });
};


export const adminCreateOrder = async (req, res) => {
  try {
    const {
      customer,        // { name, email }
      items,
      deliveryAddress,
      paymentMethod,
      deliveryFee,
      isPaid = false,
      description = "",
    } = req.body;

    // ── 1. Resolve the customer ───────────────────────────────────────────────
    if (!customer?.email?.trim())
      return res.status(400).json({ message: "Customer email is required" });

    const customerUser = await User.findOne({ email: customer.email.trim().toLowerCase() });
    if (!customerUser)
      return res.status(404).json({
        message: `No account found for "${customer.email}". Ask the customer to register first.`,
      });

    // ── 2. Validate address ───────────────────────────────────────────────────
    const address = validateAddress(deliveryAddress);

    // ── 3. Build items — no offers, prices come from the database ─────────────
    const { verifiedItems, totalAmount } = await buildItemsList(items, false); // offers OFF

    const fee = Number(deliveryFee) || DEFAULT_DELIVERY_FEE;

    // ── 4. Save ───────────────────────────────────────────────────────────────
    const order = await Order.create({
      trackingId: `ORD-${Date.now()}`,
      user: customerUser._id,
      items: verifiedItems,
      totalAmount: totalAmount + fee,
      deliveryFee: fee,
      currency: customerUser?.Currency || "PKR",
      deliveryAddress: address,
      paymentMethod,
      isPaid,
      description,
      createdByAdmin: true,
    });

    notifyOrder("created", order);
    res.status(201).json({ success: true, order });
  } catch (err) {
    console.error("adminCreateOrder error:", err);
  }
};


// ─────────────────────────────────────────────
// Update Order  (admin only)
// PATCH /api/admin/orders/:orderId
// ─────────────────────────────────────────────
// Handles every editable field from the Edit Order modal:
//   status, isPaid, paymentMethod, deliveryAddress,
//   description, trackingId, deliveryFee (recalculates totalAmount)
// Only fields present in the request body are updated.
// ─────────────────────────────────────────────

export const updateOrder = async (req, res) => {
  try {
    const { orderId } = req.params;

    const {
      status,
      isPaid,
      paymentMethod,
      deliveryAddress,
      description,
    } = req.body;

    console.log(`📦 Updating order ${orderId}:`, { status, isPaid, paymentMethod, deliveryAddress });

    // ── 1. Fetch existing order ───────────────────────────────────────────────
    const order = await Order.findById(orderId);
    if (!order)
      return res.status(404).json({ success: false, message: "Order not found" });

    // ── 2. Validate status ────────────────────────────────────────────────────
    const ALLOWED_STATUSES = ["pending", "preparing", "out_for_delivery", "delivered", "cancelled"];
    if (status !== undefined && !ALLOWED_STATUSES.includes(status))
      return res.status(400).json({ success: false, message: "Invalid status value" });

    // ── 3. Validate paymentMethod ─────────────────────────────────────────────
    const ALLOWED_METHODS = ["cash_on_delivery", "card"];
    if (paymentMethod !== undefined && !ALLOWED_METHODS.includes(paymentMethod))
      return res.status(400).json({ success: false, message: "Invalid payment method" });

    // ── 4. Build update object — only touch fields that were actually sent ─────
    const updateFields = {};

    if (status !== undefined) updateFields.status = status;
    if (paymentMethod !== undefined) updateFields.paymentMethod = paymentMethod;
    if (description !== undefined) updateFields.description = String(description || "").trim();


    // isPaid — accept boolean or string "true"/"false"
    if (isPaid !== undefined)
      updateFields.isPaid = isPaid === true || isPaid === "true";

    // Delivering an order always marks it as paid
    if (status === "delivered")
      updateFields.isPaid = true;

    // Delivery address — deep-merge so partial patches don't wipe existing fields
    if (deliveryAddress && typeof deliveryAddress === "object") {
      const existing = order.deliveryAddress || {};
      updateFields.deliveryAddress = {
        street: String(deliveryAddress.street || existing.street || "").trim(),
        city: String(deliveryAddress.city || existing.city || "").trim(),
        phone: String(deliveryAddress.phone || existing.phone || "").trim(),
      };
    }


    // ── 5. Guard: nothing to update ───────────────────────────────────────────
    if (Object.keys(updateFields).length === 0)
      return res.status(400).json({ success: false, message: "No valid fields to update" });

    // ── 6. Persist ────────────────────────────────────────────────────────────
    const updated = await Order.findByIdAndUpdate(
      orderId,
      { $set: updateFields },
      { new: true, runValidators: true }
    ).populate("user", "name email profileImage");

    notifyOrder("updated", updated);
    return res.status(200).json({
      success: true,
      message: "Order updated successfully",
      data: updated,
    });

  } catch (err) {
    console.error("updateOrder error:", err);
    return res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};


export const markOrderPaid = async (req, res) => {
  try {
    const { orderId } = req.params;
    const updated = await Order.findByIdAndUpdate(
      orderId,
      { isPaid: true, status: "preparing" },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Order not found" });
    notifyOrder("paid", updated);
    res.status(200).json({ success: true, message: "Order marked as paid", order: updated });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};


export const trackOrder = async (req, res) => {
  try {
    const { trackingId } = req.params;
    const order = await Order.findOne({ trackingId: trackingId.trim().toUpperCase() });
    if (!order) return res.status(404).json({ message: "Order not found. Please check your Tracking ID." });
    return res.status(200).json({
      id: order._id,
      trackingId: order.trackingId,
      status: order.status,
      date: order.createdAt,
      totalAmount: order.totalAmount,
      items: order.items,
      deliveryAddress: order.deliveryAddress,
      paymentMethod: order.paymentMethod,
      isPaid: order.isPaid,
    });
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};


export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: orders });
  } catch {
    return res.status(500).json({ success: false, message: "Server error" });
  }
};


export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId).populate("user", "name email profileImage");
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });
    return res.status(200).json({ success: true, data: order });
  } catch (err) {
    return res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};


export const getAllOrders = async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.max(parseInt(req.query.limit, 10) || 30, 1);
    const skip = (page - 1) * limit;

    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.paymentMethod) filter.paymentMethod = req.query.paymentMethod;
    if (typeof req.query.isPaid !== "undefined") filter.isPaid = String(req.query.isPaid) === "true";

    const search = String(req.query.search || "").trim();
    if (search) {
      const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(escaped, "i");
      const orFilters = [
        { trackingId: regex },
        { "items.name": regex },
      ];

      const idToken = search.replace(/^#/, "").trim();
      if (/^[a-f\d]{24}$/i.test(idToken)) {
        orFilters.push({ _id: idToken });
      } else if (/^[a-f\d]{4,23}$/i.test(idToken)) {
        const idEsc = idToken.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        orFilters.push({
          $expr: {
            $regexMatch: {
              input: { $toString: "$_id" },
              regex: idEsc,
              options: "i",
            },
          },
        });
      }

      let matchedUsers = [];
      try {
        matchedUsers = await User.find({
          $or: [{ name: regex }, { email: regex }],
        }).select("_id");
        console.log(`🔍 Search: "${search}" → Found ${matchedUsers.length} matching user(s)`);
      } catch (userErr) {
        console.error("❌ User search failed:", userErr.message);
      }

      if (matchedUsers.length > 0) {
        orFilters.push({ user: { $in: matchedUsers.map((u) => u._id) } });
      }

      filter.$or = orFilters;
    }

    const [orders, totalFiltered, allOrdersForStats] = await Promise.all([
      Order.find(filter)
        .populate("user", "name email profileImage")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Order.countDocuments(filter),
      Order.find({}, "status"),
    ]);

    const stats = {
      total: allOrdersForStats.length,
      pending: allOrdersForStats.filter((o) => o.status === "pending").length,
      preparing: allOrdersForStats.filter((o) => o.status === "preparing").length,
      out_for_delivery: allOrdersForStats.filter((o) => o.status === "out_for_delivery").length,
      delivered: allOrdersForStats.filter((o) => o.status === "delivered").length,
      cancelled: allOrdersForStats.filter((o) => o.status === "cancelled").length,
    };

    return res.status(200).json({
      success: true,
      stats,
      data: orders,
      count: orders.length,
      pagination: {
        page,
        limit,
        totalItems: totalFiltered,
        totalPages: Math.ceil(totalFiltered / limit) || 1,
      },
    });

  } catch (error) {
    console.error("GetAllOrders Error:", error);
    return res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};


export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowedStatuses = ["pending", "preparing", "out_for_delivery", "delivered", "cancelled"];
    if (!allowedStatuses.includes(status))
      return res.status(400).json({ success: false, message: "Invalid status" });

    const order = await Order.findByIdAndUpdate(
      req.params.orderId,
      { status, ...(status === "delivered" ? { isPaid: true } : {}) },
      { returnDocument: "after" }
    ).populate("user", "name email");

    if (!order) return res.status(404).json({ success: false, message: "Order not found" });
    notifyOrder("updated", order);
    return res.status(200).json({ success: true, message: "Order updated successfully", data: order });
  } catch (err) {
    return res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};


export const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });
    notifyOrder("deleted", order);
    return res.status(200).json({ message: "Order deleted successfully" });
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};