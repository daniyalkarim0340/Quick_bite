import { api } from "../apiinstance";

const ADMINORDER_PAGE_API = {
  getMyOrders: () => api.get("/orders/my-orders"),

  getAllOrders: (queryString = "") => api.get(`/orders?${queryString}`),

  getOrderById: (id) => api.get(`/orders/${id}`),

  updateOrderStatus: (id, status) =>
    api.patch(`/orders/${id}/status`, { status }),

  updateOrder: (id, payload) => api.patch(`/orders/${id}`, payload),

  deleteOrder: (id) => api.delete(`/orders/${id}`),
  createOrder: (data) => api.post(`/orders`, data),
  adminCreateOrder: (data) => api.post(`/orders/admin-create`, data),
};

export { ADMINORDER_PAGE_API };
