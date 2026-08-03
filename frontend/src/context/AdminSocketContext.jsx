import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { getSocket, joinAdmin } from "../socket";

const AdminSocketContext = createContext({ notifications: [], clear: () => {} });

export const AdminSocketProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const socket = getSocket();
    joinAdmin();
    const onNotify = (n) => setNotifications((prev) => [n, ...prev].slice(0, 20));
    socket.on("notification", onNotify);
    return () => socket.off("notification", onNotify);
  }, []);

  const clear = useCallback(() => setNotifications([]), []);

  return (
    <AdminSocketContext.Provider value={{ notifications, clear }}>
      {children}
    </AdminSocketContext.Provider>
  );
};

export const useAdminSocket = () => useContext(AdminSocketContext);
