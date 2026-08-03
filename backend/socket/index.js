import { Server } from "socket.io";

let io = null;

const ORIGINS = ["http://localhost:5173", "https://karakorameats.vercel.app"];

export const initSocket = (server) => {
  io = new Server(server, { cors: { origin: ORIGINS, credentials: true } });

  io.on("connection", (socket) => {
    socket.on("join:admin", () => socket.join("admin"));
    socket.on("join:track", (id) => id && socket.join(`track:${String(id).toUpperCase()}`));
    socket.on("join:order", (id) => id && socket.join(`order:${id}`));
  });

  return io;
};

export const getIO = () => io;
