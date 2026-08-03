// SettingsPage.jsx  — wire-up example
import React, { useState } from "react";
import Sidebar from "./Sidebar";
import ProfilePanel from "./ProfilePanel";
import ChangePasswordPanel from "./ChangePasswordPanel";
import OrderHistoryPanel from "./OrderHistoryPanel";

const SettingsPage = ({ user, setUser, onLogout, isLoggingOut }) => {
  const [activeTab, setActiveTab] = useState("profile");

  const renderPanel = () => {
    switch (activeTab) {
      case "profile":
        return (
          <ProfilePanel
            user={user}
            setUser={setUser}
            onLogout={onLogout}
            isLoggingOut={isLoggingOut}
          />
        );
      case "password":
        return <ChangePasswordPanel />;
      case "orders":
        return <OrderHistoryPanel />;
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 overflow-y-auto">
        {renderPanel()}
      </main>
    </div>
  );
};

export default SettingsPage;