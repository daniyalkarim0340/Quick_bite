import { api } from "../apiinstance";

const ADMINUSER_PAGE_API = {
  getallusers: async (queryString = "") => {
    return await api.get(`/users/getallusers${queryString ? `?${queryString}` : ""}`);
  },
  // Block a user (admin only)
  blockUser: async (id) => {
    return await api.patch(`/users/blockedusers/${id}`);
  },
  // Unblock a user (admin only)
  unblockUser: async (id) => {
    return await api.patch(`/users/activeusers/${id}`);
  },
  // Delete user — backend may not implement this, but keep for frontend usage
  deleteUser: async (id) => {
    return await api.delete(`/users/deleteusers/${id}`);
  },
  // Get user's orders — backend may not implement a user-specific orders route
  getUserOrders: async (id) => {
    return await api.get(`/users/${id}/orders`);
  },
};

export { ADMINUSER_PAGE_API };
