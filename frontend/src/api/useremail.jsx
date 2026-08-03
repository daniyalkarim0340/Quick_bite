import { api } from "./apiinstance";

const useremail = {
  subscribe: (email) => {
    return api.post("/email/subscribe", email);
  },
};
export { useremail };
