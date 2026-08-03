import { api } from "./apiinstance";

const authApi = {
  register: (data) => {
    return api.post("/auth/register", data);
  },
  login: (data) => {
    return api.post("/auth/login", data);
  },
  updateProfile: (data) => {
    return api.patch("/auth/profile", data);
  },
  uploadAvatar: (formData) => {
    return api.post("/auth/profile/avatar", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
  forgotPassword: (data) => {
    return api.post("/auth/forgotpassword", data);
  },
  resetPassword: (token, data) => {
    return api.post(`/auth/resetpassword/${token}`, data);
  },
  refreshToken: () => {
    return api.post("/auth/refreshtoken");
  },
  logout: () => {
    return api.post("/auth/logout");
  },
};

export { authApi };

