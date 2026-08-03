// In router.jsx or a separate file
import { useAuth } from "../../context/AuthContext";
import { authApi } from "../../api/authapi";
import { useState } from "react";
import AccountLayout from "../../pages/profile";
import { ProfileSkeleton } from "../reactkeleton";

const ProfileWrapper = () => {
  const { user, setUser, setAccessToken, loading, isAuthenticated } = useAuth();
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

  if (loading) return <ProfileSkeleton />;
  if (!isAuthenticated || !user) return null;

  return (
    <AccountLayout
      user={user}
      setUser={setUser}
      onLogout={handleLogout}
      isLoggingOut={isLoggingOut}
      role={user.role}
    />
  );
};

export default ProfileWrapper;
