import { api } from "../apiinstance";

const Rideradmin = {
  // Get all rider applications for the admin dashboard
  GetAllRiders: async () => {
    const response = await api.get("/rider");
    return response.data.data || [];
  },

  // Public/User facing: Create a new rider application
  CreateRider: async (riderData) => {
    const response = await api.post("/rider/apply", riderData);
    return response.data;
  },

  // Admin: Delete/Purge a rider node
  DeleteRider: async (id) => {
    const response = await api.delete(`/rider/${id}`);
    return response.data;
  },
};

export { Rideradmin };