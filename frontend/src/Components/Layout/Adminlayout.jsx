// src/Components/Layout/Adminlayout.jsx

import { Outlet } from "react-router-dom";
import Sidebar, { SidebarProvider } from "../UI/admin/adminlayout/Sidebar";
import Topbar from "../UI/admin/adminlayout/Topbar";
import { AdminSocketProvider } from "../../context/AdminSocketContext";

const AdminLayout = () => {
  return (
    <SidebarProvider>
      <AdminSocketProvider>
        <div className="flex h-screen overflow-hidden bg-gray-50">
          <Sidebar />
          <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
            <Topbar />
            <main className="flex-1 overflow-y-auto">
              <div className="p-4 sm:p-6">
                <Outlet />
              </div>
            </main>
          </div>
        </div>
      </AdminSocketProvider>
    </SidebarProvider>
  );
};

export default AdminLayout;
