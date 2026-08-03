import { useContext } from "react"
import { authContext } from "../context/AuthContext";

export const USEAUTH = () => {
    return useContext(authContext);
}