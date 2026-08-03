import { useEffect } from "react";
import { getSocket } from "../socket";

export const useSocket = (event, handler) => {
  useEffect(() => {
    const socket = getSocket();
    socket.on(event, handler);
    return () => socket.off(event, handler);
  }, [event, handler]);
};
