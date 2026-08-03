import { api } from "./apiinstance"; // Axios instance

const productApi = {
  createProduct: (productData) =>
    api.post("products/createproduct", productData),
  getProductsByCategory: (category) =>
    api.get(`products/products?category=${encodeURIComponent(category)}`),
  getAllProducts: (params = {}) =>
    api.get("products/getallproducts", { params }),
  searchProducts: (query) =>
    api.get("products/getallproducts", { params: { search: query } }),

  sortbyPrice: (order = "asc") => {
    const sortParam = order === "desc" ? "-price" : "price";
    return api.get(`/products/getallproducts?sort=${sortParam}`);
  },
  getProductById: (id) => api.get(`products/getproduct/${id}`),
  deleteProduct: (id) => api.delete(`products/deleteproduct/${id}`),
  updateProduct: (id, productData) =>
    api.put(`products/updateproduct/${id}`, productData),
};
export default productApi;
