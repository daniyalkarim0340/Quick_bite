import React, { useState } from "react";
import { LuUser, LuLock, LuSettings2 } from "react-icons/lu";
import { HiHome } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { authApi } from "../../api/authapi";
import ProfilePanel from "../../Components/UI/profile/profile-panel";
import ChangePasswordPanel from "../../Components/UI/profile/Changepasswordpanel ";
import CurrencySelector from "../../Components/UI/CurrencySelector";
import Button from "../../Components/UI/Button";

// ─── Constants ────────────────────────────────────────────────────────────────

const TABS = [
  { id: "profile", label: "My Profile", Icon: LuUser },
  { id: "password", label: "Change Password", Icon: LuLock },
  { id: "preferences", label: "Preferences", Icon: LuSettings2 },
];

// ─── Topbar ───────────────────────────────────────────────────────────────────

const AdminTopbar = ({ user, activeTab, setActiveTab }) => {
  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "AD";

  return (
    <header className="bg-white border-b border-gray-100 flex items-center justify-between px-3 sm:px-6 shrink-0 sticky top-0 z-30 min-h-15 gap-2">
      {/* Left — tab buttons + Home Button */}
      <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide flex-1 min-w-0 py-2">
        {/* Home Button */}
        <Button
          type="button"
          onClick={() => (window.location.href = "/")}
          className="flex items-center gap-1.5 px-2 sm:px-4 py-2 rounded-xl text-[12px] sm:text-[13px] font-bold transition-all duration-200 text-gray-500 hover:bg-gray-100 hover:text-gray-800 shrink-0 border-r border-gray-100 pr-2 sm:pr-4 mr-1"
        >
          <HiHome size={14} />
          <span className="hidden xs:inline sm:inline">Home</span>
        </Button>

        {TABS.map((tab) => {
          const { id, label, Icon } = tab;
          const isActive = activeTab === id;
          return (
            <Button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-1.5 px-2 sm:px-4 py-2 rounded-xl text-[12px] sm:text-[13px] font-bold transition-all duration-200 shrink-0 whitespace-nowrap ${
                isActive
                  ? "bg-[#E63946] text-white shadow-sm shadow-orange-200"
                  : "text-gray-500 hover:bg-gray-100 hover:text-gray-800"
              }`}
            >
              <Icon size={14} />
              <span className="hidden sm:inline">{label}</span>
            </Button>
          );
        })}
      </div>


      {/* Right — avatar + name */}
      <div className="flex items-center gap-2 shrink-0">
        <div className="hidden sm:flex flex-col items-end leading-tight">
          <span className="text-[13px] font-black text-gray-800">
            {user?.name || "Admin"}
          </span>
          <span className="text-[11px] text-gray-400 font-medium capitalize">
            {user?.role || "Super admin"}
          </span>
        </div>
        <div className="w-8 h-8 rounded-xl bg-[#E63946] flex items-center justify-center shrink-0 shadow-sm shadow-orange-200">
          <span className="text-white text-xs font-black">{initials}</span>
        </div>
      </div>
    </header>
  );
};

// ─── Page ─────────────────────────────────────────────────────────────────────

const AdminProfile = () => {
  const { user, setUser, setAccessToken } = useAuth();
  const [activeTab, setActiveTab] = useState("profile");
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await authApi.logout();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setAccessToken(null);
      setUser(null);
      setIsLoggingOut(false);
      navigate("/login", { replace: true });
    }
  };

  return (
    <div className="flex flex-col flex-1 min-h-screen bg-[#FAFAFA]">
      <AdminTopbar
        user={user}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
        {activeTab === "profile" ? (
          <ProfilePanel
            user={user}
            setUser={setUser}
            onLogout={handleLogout}
            isLoggingOut={isLoggingOut}
          />
        ) : activeTab === "password" ? (
          <div className="[&_button[type='submit']]:bg-[#1F2937] [&_button[type='submit']]:hover:bg-[#E63946] [&_button[type='submit']]:transition-colors [&_button[type='submit']]:duration-200">
            <ChangePasswordPanel />
          </div>
        ) : (
          <div className="max-w-md w-full mx-auto sm:mx-0">
            <h2 className="text-xl sm:text-2xl font-black text-gray-900 mb-1">
              Preferences
            </h2>
            <p className="text-sm text-gray-400 font-medium mb-6 sm:mb-8">
              Customize your app experience
            </p>
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-gray-100 shadow-sm p-5 sm:p-7">
              <CurrencySelector />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminProfile;
