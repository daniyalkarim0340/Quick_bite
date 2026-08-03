import React, { useState } from "react";
import { LuShieldCheck } from "react-icons/lu";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { MdErrorOutline, MdCheckCircleOutline } from "react-icons/md";
import { userProfile } from "../../../api/user-profile";
import { useTranslation } from "react-i18next";
import Button from "../Button";

const ChangePasswordPanel = () => {
  const { t } = useTranslation();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");

  // ── Strength calculation ──────────────────────────────────────────────────
  const getStrength = (pwd) => {
    if (!pwd) return null;
    let score = 0;
    if (pwd.length >= 8) score++;
    if (pwd.length >= 12) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    if (score <= 1) return { labelKey: "weak", color: "bg-red-400", width: "w-1/4", text: "text-red-500" };
    if (score <= 3) return { labelKey: "fair", color: "bg-orange-400", width: "w-2/4", text: "text-orange-500" };
    if (score === 4) return { labelKey: "good", color: "bg-yellow-400", width: "w-3/4", text: "text-yellow-600" };
    return { labelKey: "strong", color: "bg-green-500", width: "w-full", text: "text-green-600" };
  };

  const strength = getStrength(newPassword);

  // ── Submit ────────────────────────────────────────────────────────────────
  const handlePasswordChange = async () => {
    setPasswordError("");
    setPasswordSuccess("");

    if (!currentPassword || !newPassword) {
      setPasswordError(t("profile.passwordPanel.errorBothRequired"));
      return;
    }
    if (newPassword.length < 8) {
      setPasswordError(t("profile.passwordPanel.errorMinLength"));
      return;
    }
    if (currentPassword === newPassword) {
      setPasswordError(t("profile.passwordPanel.errorSamePassword"));
      return;
    }

    try {
      setIsChangingPassword(true);
      const res = await userProfile.changePassword({ currentPassword, newPassword });
      setPasswordSuccess(res.data?.message || t("profile.passwordPanel.successMessage"));
      setCurrentPassword("");
      setNewPassword("");
      setTimeout(() => setPasswordSuccess(""), 5000);
    } catch (err) {
      setPasswordError(err.response?.data?.message || t("profile.passwordPanel.errorChangeFailed"));
    } finally {
      setIsChangingPassword(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto w-full p-6 sm:p-8 space-y-6">

      {/* ── Page Title ────────────────────────────────────── */}
      <div>
        <h1 className="text-2xl font-black text-gray-900">{t("profile.passwordPanel.title")}</h1>
        <p className="text-gray-500 text-sm mt-0.5">
          {t("profile.passwordPanel.subtitle")}
        </p>
      </div>

      {/* ── Form Card ─────────────────────────────────────── */}
      <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden">

        {/* Card header */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-50">
          <div className="w-9 h-9 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
            <LuShieldCheck size={17} className="text-[#E63946]" />
          </div>
          <div>
            <p className="text-sm font-black text-gray-900">{t("profile.passwordPanel.securitySettings")}</p>
            <p className="text-xs text-gray-400 mt-0.5">{t("profile.passwordPanel.updatePassword")}</p>
          </div>
        </div>

        <div className="px-6 py-6 space-y-5">

          {/* Error banner */}
          {passwordError && (
            <div className="flex items-center gap-3 bg-red-50 border border-red-100 text-red-600 text-sm font-medium px-4 py-3 rounded-2xl">
              <MdErrorOutline size={18} className="shrink-0" />
              {passwordError}
            </div>
          )}

          {/* Success banner */}
          {passwordSuccess && (
            <div className="flex items-center gap-3 bg-green-50 border border-green-100 text-green-700 text-sm font-medium px-4 py-3 rounded-2xl">
              <MdCheckCircleOutline size={18} className="shrink-0" />
              {passwordSuccess}
            </div>
          )}

          {/* Current Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-black text-gray-600 uppercase tracking-wide">
              {t("profile.passwordPanel.currentPassword")}
            </label>
            <div className="relative">
              <input
                type={showCurrentPassword ? "text" : "password"}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder={t("profile.passwordPanel.placeholderCurrent")}
                className="w-full px-4 py-3.5 pr-12 border border-gray-200 rounded-2xl text-sm font-medium text-gray-800 placeholder:text-gray-300 bg-gray-50 focus:bg-white focus:border-[#E63946] focus:outline-none transition-colors"
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-4">
                <Button
                  type="button"
                  onClick={() => setShowCurrentPassword((v) => !v)}
                  className="text-gray-400 hover:text-gray-700 transition-colors p-0 leading-none"
                  ariaLabel={showCurrentPassword ? "Hide password" : "Show password"}
                >
                  {showCurrentPassword ? <AiOutlineEyeInvisible size={18} /> : <AiOutlineEye size={18} />}
                </Button>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-dashed border-gray-100" />

          {/* New Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-black text-gray-600 uppercase tracking-wide">
              {t("profile.passwordPanel.newPassword")}
            </label>
            <div className="relative">
              <input
                type={showNewPassword ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder={t("profile.passwordPanel.placeholderNew")}
                className="w-full px-4 py-3.5 pr-12 border border-gray-200 rounded-2xl text-sm font-medium text-gray-800 placeholder:text-gray-300 bg-gray-50 focus:bg-white focus:border-[#E63946] focus:outline-none transition-colors"
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-4">
                <Button
                  type="button"
                  onClick={() => setShowNewPassword((v) => !v)}
                  className="text-gray-400 hover:text-gray-700 transition-colors p-0 leading-none"
                  ariaLabel={showNewPassword ? "Hide password" : "Show password"}
                >
                  {showNewPassword ? <AiOutlineEyeInvisible size={18} /> : <AiOutlineEye size={18} />}
                </Button>
              </div>
            </div>

            {/* Strength meter */}
            {strength && (
              <div className="space-y-1.5 pt-1">
                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${strength.color} ${strength.width}`}
                  />
                </div>
                <p className={`text-xs font-bold ${strength.text}`}>
                  {t(`profile.passwordPanel.${strength.labelKey}`)} {t("profile.passwordPanel.passwordLabel")}
                </p>
              </div>
            )}
          </div>

          {/* Tips */}
          <div className="bg-gray-50 rounded-2xl px-4 py-3.5 space-y-1">
            <p className="text-xs font-black text-gray-500 uppercase tracking-wide mb-2">
              {t("profile.passwordPanel.tipsTitle")}
            </p>
            {[
              t("profile.passwordPanel.tip1"),
              t("profile.passwordPanel.tip2"),
              t("profile.passwordPanel.tip3"),
              t("profile.passwordPanel.tip4"),
            ].map((tip, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#E63946] shrink-0" />
                <p className="text-xs text-gray-400 font-medium">{tip}</p>
              </div>
            ))}
          </div>

          {/* Submit */}
          <Button
            type="button"
            onClick={handlePasswordChange}
            disabled={isChangingPassword}
            loading={isChangingPassword}
            className="w-full bg-[#1F2937] text-white py-4 rounded-2xl font-black text-sm hover:bg-[#E63946] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isChangingPassword ? t("profile.passwordPanel.updating") : t("profile.passwordPanel.updateBtn")}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChangePasswordPanel;
