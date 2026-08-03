import React, { useState } from "react";
import ProfilePanel from "../Components/UI/profile/profile-panel";
import OrderHistoryPanel from "../Components/UI/profile/order-history";
import ChangePasswordPanel from "../Components/UI/profile/Changepasswordpanel .jsx";
import CurrencySelector from "../Components/UI/CurrencySelector.jsx";
import Sidebar from "../Components/UI/profile/Sidebar";

const AccountLayout = ({ user, setUser, onLogout, isLoggingOut }) => {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#FAFAFA] gap-0">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} user={user} />

      <main className="flex-1 p-8 lg:p-16 overflow-y-auto">
        <div className="max-w-6xl">
          {activeTab === "profile" ? (
            <ProfilePanel
              user={user}
              setUser={setUser}
              onLogout={onLogout}
              isLoggingOut={isLoggingOut}
            />
          ) : activeTab === "password" ? (
            <ChangePasswordPanel />
          ) : activeTab === "preferences" ? (
            <CurrencySelector />
          ) : (
            <OrderHistoryPanel />
          )}
        </div>
      </main>
    </div>
  );
};

export default AccountLayout;
