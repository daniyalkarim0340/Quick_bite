import {api} from "./apiinstance"

const reviewapi={
    createreview: (data) => api.post("/review", data),
    getallreview: () => api.get("/review/all"),
    deletereview: (id) => api.delete(`/review/${id}`)
                 
}

export default reviewapi