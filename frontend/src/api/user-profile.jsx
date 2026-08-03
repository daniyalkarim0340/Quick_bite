import { api } from "./apiinstance";

export const userProfile = {
  // ✅ FIXED - Properly handle FormData for file uploads
  updateProfile: async (data) => {
    // If data is FormData (file upload), use multipart/form-data
    if (data instanceof FormData) {
      return await api.put("/user/profile/update", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
    }
    // Otherwise, send as JSON
    return await api.put("/user/profile/update", data);
  },
  getProfile: async () => {
    return await api.get("/user/profile");
  },

  // ✅ FIXED - Send JSON for password change
  changePassword: async (data) => {
    return await api.post("/user/change-password", data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
  },
};
