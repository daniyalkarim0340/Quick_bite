import { api } from "./apiinstance";

export const postalCode = {
  postCode: async (data) => {
    return await api.post("/postal/check-postcode", data);
  },
};
