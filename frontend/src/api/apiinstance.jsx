import axios from "axios";

const isLocalhost =
  typeof window !== "undefined" &&
  (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");

const baseURL =
  isLocalhost
    ? "http://localhost:5000/api"
    : (import.meta.env.VITE_API_BASE_URL || "https://food-website-1-mcmz.onrender.com/api");

const api = axios.create({
  baseURL,
  withCredentials: true,
});

export { api };









































































// import Order from "../models/orderModel.js";
// import Product from "../models/productModel.js";
// import Offer from "../models/offer.model.js"
// import { User } from "../models/users.js";

// export const createOrder = async (req, res) => {
//   try {
//     const { items, deliveryAddress, paymentMethod, deliveryFee } = req.body;

//     if (!Array.isArray(items) || items.length === 0)
//       return res.status(400).json({ message: "Order items are required" });

//     const street = deliveryAddress?.street?.trim();
//     const city = deliveryAddress?.city?.trim();
//     const phone = deliveryAddress?.phone?.trim();

//     if (!street || !city || !phone)
//       return res.status(400).json({ message: "Delivery address with street, city, and phone is required" });

//     let totalAmount = 0;
//     const verifiedItems = [];

//     for (const item of items) {
//       const dbProduct = await Product.findById(item.product);
//       if (!dbProduct)
//         return res.status(404).json({ message: "Product not found" });

//       const requestedSize = String(item.size || "standard").toLowerCase().trim();
//       const quantity = Number(item.quantity);

//       if (!Number.isFinite(quantity) || quantity <= 0)
//         return res.status(400).json({ message: "Invalid item quantity" });

//       // ── Base price ───────────────────────────────────────────────
//       let unitPrice = Number(dbProduct.price);
//       if (
//         (!Number.isFinite(unitPrice) || unitPrice <= 0) &&
//         Array.isArray(dbProduct.variants) &&
//         dbProduct.variants.length > 0
//       ) {
//         const selectedVariant = dbProduct.variants.find(
//           (v) => String(v.size || "").toLowerCase() === requestedSize
//         );
//         unitPrice = Number(selectedVariant?.price) || Number(dbProduct.variants[0]?.price);
//       }

//       if (!Number.isFinite(unitPrice) || unitPrice <= 0)
//         return res.status(400).json({ message: `Invalid price for product ${dbProduct.name}` });

//       // ── Offer discount ───────────────────────────────────────────
//       let offerDiscount = 0;
//       let appliedOffer = null;

//       if (item.offerId) {
//         const now = new Date();
//         const offer = await Offer.findOne({
//           _id: item.offerId,
//           isActive: true,
//           startTime: { $lte: now },
//           endTime: { $gte: now },
//         });

//         if (offer) {
//           const productInOffer =
//             offer.products.some((p) => p.toString() === dbProduct._id.toString()) ||
//             offer.categories.some((c) => c.toString() === dbProduct.category?.toString());

//           if (productInOffer) {
//             offerDiscount = offer.discountType === "percentage"
//               ? unitPrice * (offer.discountValue / 100)
//               : Math.min(offer.discountValue, unitPrice);
//             appliedOffer = offer;
//           }
//         }
//       }

//       const discountedUnitPrice = unitPrice - offerDiscount;

//       // ── Bulk 5% discount (qty >= 3) on top of offer price ────────
//       const itemSubtotal = discountedUnitPrice * quantity;
//       const bulkDiscount = quantity >= 3 ? itemSubtotal * 0.05 : 0;
//       const finalItemTotal = itemSubtotal - bulkDiscount;

//       totalAmount += finalItemTotal;

//       verifiedItems.push({
//         product: dbProduct._id,
//         name: dbProduct.name,
//         price: discountedUnitPrice,
//         quantity,
//         size: item.size,
//         image: dbProduct.image?.secure_url || null,
//         originalPrice: unitPrice,
//         offerDiscount: offerDiscount > 0 ? offerDiscount : undefined,
//         offerTitle: appliedOffer?.title || undefined,
//         discount: bulkDiscount > 0 ? bulkDiscount : undefined,
//         discountRate: bulkDiscount > 0 ? 5 : undefined,
//       });
//     }

//     const deliveryFeeAmount = Number(deliveryFee) || 250;
//     totalAmount += deliveryFeeAmount;

//     const order = new Order({
//       trackingId: `ORD-${Date.now()}`,
//       user: req.user._id,
//       items: verifiedItems,
//       totalAmount,
//       deliveryFee: deliveryFeeAmount,
//       currency: req.user?.Currency || "PKR",
//       deliveryAddress: { street, city, phone },
//       paymentMethod,
//     });

//     const savedOrder = await order.save();
//     res.status(201).json({ success: true, order: savedOrder });

//   } catch (error) {
//     res.status(500).json({ message: "Order creation failed", error: error.message });
//   }
// };

// export const markOrderPaid = async (req, res) => {
//   try {
//     const { orderId } = req.params;
//     const updated = await Order.findByIdAndUpdate(
//       orderId,
//       { isPaid: true, status: "preparing" },
//       { new: true }
//     );
//     if (!updated) return res.status(404).json({ message: "Order not found" });
//     res.status(200).json({ success: true, message: "Order marked as paid", order: updated });
//   } catch (err) {
//     res.status(500).json({ message: "Server error" });
//   }
// };

// export const trackOrder = async (req, res) => {
//   try {
//     const { trackingId } = req.params;
//     const order = await Order.findOne({ trackingId: trackingId.trim().toUpperCase() });
//     if (!order) return res.status(404).json({ message: "Order not found. Please check your Tracking ID." });
//     return res.status(200).json({
//       id: order._id,
//       trackingId: order.trackingId,
//       status: order.status,
//       date: order.createdAt,
//       totalAmount: order.totalAmount,
//       items: order.items,
//       deliveryAddress: order.deliveryAddress,
//       paymentMethod: order.paymentMethod,
//       isPaid: order.isPaid,
//     });
//   } catch (err) {
//     return res.status(500).json({ message: "Server error", error: err.message });
//   }
// };

// export const getMyOrders = async (req, res) => {
//   try {
//     const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
//     return res.status(200).json({ success: true, data: orders });
//   } catch {
//     return res.status(500).json({ success: false, message: "Server error" });
//   }
// };

// export const getOrderById = async (req, res) => {
//   try {
//     // ✅ Fixed: populate "profileImage" instead of non-existent "avatar"
//     const order = await Order.findById(req.params.orderId).populate("user", "name email profileImage");
//     if (!order) return res.status(404).json({ success: false, message: "Order not found" });
//     return res.status(200).json({ success: true, data: order });
//   } catch (err) {
//     return res.status(500).json({ success: false, message: "Server error", error: err.message });
//   }
// };

// export const getAllOrders = async (req, res) => {
//   try {
//     const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
//     const limit = Math.max(parseInt(req.query.limit, 10) || 30, 1);
//     const skip = (page - 1) * limit;

//     const filter = {};
//     if (req.query.status) filter.status = req.query.status;
//     if (req.query.paymentMethod) filter.paymentMethod = req.query.paymentMethod;
//     if (typeof req.query.isPaid !== "undefined") filter.isPaid = String(req.query.isPaid) === "true";

//     const search = String(req.query.search || "").trim();
//     if (search) {
//       const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
//       const regex = new RegExp(escaped, "i");
//       const orFilters = [
//         { trackingId: regex },
//         // phone is numeric in schema; regex on BSON number never matches reliably
//         { "items.name": regex },
//       ];

//       // Admin UI shows # + last 8 chars of ObjectId; users often paste that or a longer hex slice.
//       const idToken = search.replace(/^#/, "").trim();
//       if (/^[a-f\d]{24}$/i.test(idToken)) {
//         orFilters.push({ _id: idToken });
//       } else if (/^[a-f\d]{4,23}$/i.test(idToken)) {
//         const idEsc = idToken.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
//         orFilters.push({
//           $expr: {
//             $regexMatch: {
//               input: { $toString: "$_id" },
//               regex: idEsc,
//               options: "i",
//             },
//           },
//         });
//       }

//       // ✅ Fixed: wrapped in try/catch so a user-lookup failure
//       //    doesn't kill the entire search — trackingId/phone still work.
//       let matchedUsers = [];
//       try {
//         matchedUsers = await User.find({
//           $or: [{ name: regex }, { email: regex }],
//         }).select("_id");

//         console.log(`🔍 Search: "${search}" → Found ${matchedUsers.length} matching user(s)`);
//       } catch (userErr) {
//         console.error("❌ User search failed:", userErr.message);
//       }

//       if (matchedUsers.length > 0) {
//         orFilters.push({ user: { $in: matchedUsers.map((u) => u._id) } });
//       }

//       filter.$or = orFilters;
//     }

//     const [orders, totalFiltered, allOrdersForStats] = await Promise.all([
//       Order.find(filter)
//         // ✅ Fixed: removed "avatar" (doesn't exist), kept "profileImage"
//         .populate("user", "name email profileImage")
//         .sort({ createdAt: -1 })
//         .skip(skip)
//         .limit(limit),
//       Order.countDocuments(filter),
//       Order.find({}, "status"),
//     ]);

//     const stats = {
//       total: allOrdersForStats.length,
//       pending: allOrdersForStats.filter((o) => o.status === "pending").length,
//       preparing: allOrdersForStats.filter((o) => o.status === "preparing").length,
//       out_for_delivery: allOrdersForStats.filter((o) => o.status === "out_for_delivery").length,
//       delivered: allOrdersForStats.filter((o) => o.status === "delivered").length,
//       cancelled: allOrdersForStats.filter((o) => o.status === "cancelled").length,
//     };

//     return res.status(200).json({
//       success: true,
//       stats,
//       data: orders,
//       count: orders.length,
//       pagination: {
//         page,
//         limit,
//         totalItems: totalFiltered,
//         totalPages: Math.ceil(totalFiltered / limit) || 1,
//       },
//     });

//   } catch (error) {
//     console.error("GetAllOrders Error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Server error",
//       error: error.message
//     });
//   }
// };

// export const updateOrderStatus = async (req, res) => {
//   try {
//     const { status } = req.body;
//     const allowedStatuses = ["pending", "preparing", "out_for_delivery", "delivered", "cancelled"];
//     if (!allowedStatuses.includes(status))
//       return res.status(400).json({ success: false, message: "Invalid status" });

//     const order = await Order.findByIdAndUpdate(
//       req.params.orderId,
//       { status, ...(status === "delivered" ? { isPaid: true } : {}) },
//       { returnDocument: "after" }
//     ).populate("user", "name email");

//     if (!order) return res.status(404).json({ success: false, message: "Order not found" });
//     return res.status(200).json({ success: true, message: "Order updated successfully", data: order });
//   } catch (err) {
//     return res.status(500).json({ success: false, message: "Server error", error: err.message });
//   }
// };

// export const deleteOrder = async (req, res) => {
//   try {
//     const order = await Order.findByIdAndDelete(req.params.orderId);
//     if (!order) return res.status(404).json({ message: "Order not found" });
//     return res.status(200).json({ message: "Order deleted successfully" });
//   } catch (err) {
//     return res.status(500).json({ message: "Server error", error: err.message });
//   }
// };
