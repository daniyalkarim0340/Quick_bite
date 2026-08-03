import { api } from "../apiinstance";

const Partneradmin = {

  Getallparnter: async () => {
    const response = await api.get("/partner");
    return response.data;
  },


  CreatePartner: async (partnerData) => {
    const response = await api.post("/partner", partnerData);
    return response.data;
  },


  DeletePartner: async (id) => {
    const response = await api.delete(`/partner/${id}`);
    return response.data;
  },

};

export { Partneradmin };