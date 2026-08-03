import { api } from "./apiinstance.jsx";

export const getOffers = async () => {
  const response = await api.get("/offers");
  return response.data;
};

export const getOfferById = async (id) => {
  const response = await api.get(`/offers/${id}`);
  return response.data;
};

export const createOffer = async (offerData) => {
  const response = await api.post("/offers", offerData);
  return response.data;
};

export const updateOffer = async (id, offerData) => {
  const response = await api.put(`/offers/${id}`, offerData);
  return response.data;
};

export const deleteOffer = async (id) => {
  const response = await api.delete(`/offers/${id}`);
  return response.data;
};

export const activateOffer = async (id) => {
  const response = await api.patch(`/offers/${id}/activate`);
  return response.data;
};

export const checkClaimStatus = async (id) => {
  const response = await api.get(`/offers/${id}/claim-status`);
  return response.data;
};

export const claimOffer = async (id) => {
  const response = await api.post(`/offers/${id}/claim`);
  return response.data;
};