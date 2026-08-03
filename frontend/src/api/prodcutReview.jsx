import { api } from "./apiinstance";

const getProductReview = {
  getUserReviews: async (id) => {
    return await api.get(`/productreviews/getproductreviews/${id}`);
  },
  createReview: async (data) => {
    return await api.post(`/productreviews/createreview`, data);
  },
  deleteReview: async (id) => {
    return await api.delete(`/productreviews/deletereview/${id}`);
  },
};
export default getProductReview;
