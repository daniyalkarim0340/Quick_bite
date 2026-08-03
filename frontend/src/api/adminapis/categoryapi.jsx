import { api } from "../apiinstance";
const ADMINCATEGORY_PAGE_API = {
  getAllCategories: (queryString = "") => api.get(`/categories?${queryString}`),

  createCategory: (payload) => api.post("/categories", payload),

  updateCategory: (id, payload) => api.put(`/categories/${id}`, payload),

  deleteCategory: (id) => api.delete(`/categories/${id}`),
};

export { ADMINCATEGORY_PAGE_API };
