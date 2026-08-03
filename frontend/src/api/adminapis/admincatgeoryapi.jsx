import {api} from "../apiinstance";

const adminCategoryApi = {
  getCategories: () => api.get("/categories"),
};

export default adminCategoryApi;