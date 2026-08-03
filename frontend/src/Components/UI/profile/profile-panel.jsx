import { useState, useRef } from "react";
import {
  LuCamera,
  LuLogOut,
  LuUser,
  LuMail,
  LuLayoutDashboard,
} from "react-icons/lu";
import { userProfile } from "../../../api/user-profile";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Button from "../Button";

const ProfilePanel = ({ user, setUser, onLogout, isLoggingOut }) => {
  const { t } = useTranslation();
  const fileInputRef = useRef(null);
  const [image, setImage] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const navigate = useNavigate();
  console.log(user);

  console.log(user.profileImage);

  const isAdmin = user?.role === "admin";
  const avatarSrc = image
    ? URL.createObjectURL(image)
    : user?.profileImage?.public_url || null;

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "U";

  // ─── Image Upload — always uses updateProfile ────────────────────────────────
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) setImage(file);
  };

  const handleImageUpload = async () => {
    if (!image) return;
    const formData = new FormData();
    formData.append("profileImage", image);
    try {
      setIsUploading(true);
      const res = await userProfile.updateProfile(formData);
      if (res.data?.user) setUser(res.data.user);
      setImage(null);
    } catch (err) {
      alert(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Upload failed",
      );
    } finally {
      setIsUploading(false);
    }
  };

  const handleCancelImage = () => {
    setImage(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="max-w-2xl mx-auto w-full p-6 sm:p-8 space-y-6">
      {/* ── Page Title ─────────────────────────────────── */}
      <div>
        <h1 className="text-2xl font-black text-gray-900">{t("profile.profilePanel.title")}</h1>
        <p className="text-gray-500 text-sm mt-0.5">
          {t("profile.profilePanel.subtitle")}
        </p>
      </div>

      {/* ── Avatar Card ────────────────────────────────── */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 flex items-center gap-6">
        <div className="relative shrink-0">
          <div className="w-20 h-20 rounded-2xl overflow-hidden bg-orange-100 ring-2 ring-white shadow-md">
            {avatarSrc ? (
              <img
                src={avatarSrc}
                alt={user?.name || "Profile"}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-[#E63946] text-2xl font-black">
                {initials}
              </div>
            )}
          </div>
          <Button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="absolute -top-6 -left-1 w-7 h-7 bg-[#E63946] rounded-xl flex items-center justify-center shadow-md hover:bg-orange-600 transition-colors"
            title="Change photo"
          >
            <LuCamera size={13} color="white" />
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        {/* Name / email + upload actions */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="text-base font-black text-gray-900 truncate">
              {user?.name || "—"}
            </p>
            {isAdmin && (
              <span className="px-2 py-0.5 bg-orange-50 text-[#E63946] text-xs font-black rounded-lg border border-orange-100 uppercase tracking-wide">
                {t("profile.profilePanel.admin")}
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500 truncate">{user?.email || "—"}</p>

          {image && (
            <div className="flex items-center gap-2 mt-3">
              <Button
                type="button"
                onClick={handleImageUpload}
                disabled={isUploading}
                className="px-4 py-2 bg-[#1F2937] text-white text-sm font-bold rounded-xl hover:bg-[#E63946] transition-colors disabled:opacity-50"
              >
                {isUploading ? t("profile.profilePanel.uploading") : t("profile.profilePanel.savePhoto")}
              </Button>
              <Button
                type="button"
                onClick={handleCancelImage}
                className="px-4 py-2 text-sm font-bold text-gray-500 hover:text-gray-800 transition-colors"
              >
                {t("profile.profilePanel.cancel")}
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* ── Account Information ─────────────────────────── */}
      <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-50">
          <h2 className="text-sm font-black text-gray-700 uppercase tracking-wide">
            {t("profile.profilePanel.accountInfo")}
          </h2>
        </div>

        {/* Name row */}
        <div className="flex items-center gap-4 px-6 py-4 border-b border-gray-50">
          <div className="w-9 h-9 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
            <LuUser size={16} className="text-gray-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-gray-400 font-bold uppercase">
              {t("profile.profilePanel.fullName")}
            </p>
            <p className="text-sm font-bold text-gray-900 mt-0.5 truncate">
              {user?.name || "—"}
            </p>
          </div>
        </div>

        {/* Email row */}
        <div className="flex items-center gap-4 px-6 py-4">
          <div className="w-9 h-9 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
            <LuMail size={16} className="text-gray-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-gray-400 font-bold uppercase">{t("profile.profilePanel.email")}</p>
            <p className="text-sm font-bold text-gray-900 mt-0.5 truncate">
              {user?.email || "—"}
            </p>
          </div>
        </div>
      </div>

      {/* ── Admin Dashboard + Logout ────────────────────── */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6">
        <div className="flex items-center gap-3">
          <Button
            type="button"
            onClick={onLogout}
            disabled={isLoggingOut}
            className="flex-1 flex items-center justify-center gap-2.5 bg-[#1F2937] hover:bg-red-600 text-white py-3.5 rounded-2xl font-black text-sm transition-all disabled:opacity-50"
          >
            <LuLogOut size={16} />
            {isLoggingOut ? t("profile.profilePanel.loggingOut") : t("profile.profilePanel.logout")}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePanel;

