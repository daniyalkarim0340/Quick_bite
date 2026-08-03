import { api } from "./apiinstance";

const currencyApi = {
  // GET /api/currency — fetch current user's currency
  getCurrency: () => api.get("/currency"),

  // PATCH /api/currency — update user's currency
  setCurrency: (currency) => api.patch("/currency", { currency }),
};

export { currencyApi };
