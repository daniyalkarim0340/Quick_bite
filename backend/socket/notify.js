import { getIO } from "./index.js";

const TITLES = {
  created: "New order received",
  updated: "Order updated",
  deleted: "Order deleted",
  paid: "Payment received",
};

export const notifyOrder = (action, order) => {
  const io = getIO();
  if (!io || !order) return;

  const payload = {
    action,
    order: {
      _id: order._id,
      trackingId: order.trackingId,
      status: order.status,
      isPaid: order.isPaid,
      totalAmount: order.totalAmount,
      paymentMethod: order.paymentMethod,
      user: order.user,
      items: order.items,
      createdAt: order.createdAt,
    },
  };

  io.to("admin").emit("order:event", payload);
  if (order.trackingId) io.to(`track:${order.trackingId}`).emit("order:event", payload);
  if (order._id) io.to(`order:${order._id}`).emit("order:event", payload);

  if (action === "created" || action === "paid") {
    io.to("admin").emit("notification", {
      id: `${order._id}-${Date.now()}`,
      title: TITLES[action],
      body: order.trackingId,
    });
  }
};
