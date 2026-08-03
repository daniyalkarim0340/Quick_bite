import { io } from "socket.io-client";

const isLocal =
  typeof window !== "undefined" &&
  (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");

const URL = isLocal
  ? "http://localhost:5000"
  : (import.meta.env.VITE_SOCKET_URL ||
    import.meta.env.VITE_API_BASE_URL?.replace(/\/api\/?$/, "") ||
    "https://food-website-1-mcmz.onrender.com");

let socket = null;

export const getSocket = () => {
  if (!socket) socket = io(URL, { transports: ["websocket", "polling"], autoConnect: true });
  return socket;
};

export const joinAdmin = () => getSocket().emit("join:admin");
export const joinTrack = (id) => getSocket().emit("join:track", id);
export const joinOrder = (id) => getSocket().emit("join:order", id);
