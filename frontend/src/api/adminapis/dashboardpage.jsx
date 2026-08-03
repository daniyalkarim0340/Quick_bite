import { api } from "../apiinstance";

const dashdata = {
  dashboard: async () => {
    return api.get("/admin/dashboard/getdata");
  },
};
export { dashdata };
