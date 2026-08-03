import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import LoginForm from "../Components/UI/LoginSignup/LoginForm";
import homeHero from "../assets/homeassets/homehero/heroimg.png";
import { useAuth } from "../context/AuthContext";
import { authApi } from "../api/authapi";
import AccountLayout from "../pages/profile";
import Loading from "../Components/UI/Loading";

const Login = () => {
  const { t } = useTranslation();
  const { user, isAuthenticated, setAccessToken, setUser, loading } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await authApi.logout();
      setAccessToken(null);
      setUser(null);
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[80vh] bg-[#FAFAFA] flex items-center justify-center px-4 py-12">
        <Loading label={t("login.loading")} />
      </div>
    );
  }

  // ─── LOGGED IN VIEW ──────────────────────────────────────────
  if (isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#FAFAFA]">
        <AccountLayout
          user={user}
          setUser={setUser}
          onLogout={handleLogout}
          isLoggingOut={isLoggingOut}
        />
      </div>
    );
  }

  // ─── LOGGED OUT VIEW (LOGIN FORM) ─────────────────────────────
  return (
    <div className="min-h-[80vh] bg-[#FAFAFA] flex items-center justify-center px-4 py-12">
      <div className="max-w-275 w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="hidden lg:flex flex-col gap-4">
          <h2 className="text-[36px] font-semibold text-[#1F2937] font-poppins">
            {t("login.heroTitle")}
          </h2>
          <p className="text-gray-600 text-base">
            {t("login.heroSubtitle")}
          </p>
          <img src={homeHero} alt="Food" className="w-full max-w-105" />
        </div>
        <LoginForm />
      </div>
    </div>
  );
};

export default Login;
