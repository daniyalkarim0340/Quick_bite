import React from "react";
import { useTranslation } from "react-i18next";
import ResetPasswordForm from "../Components/UI/LoginSignup/ResetPasswordForm";
import hero from "../assets/homeassets/homehero/heroimage2.png";

const ResetPassword = () => {
  const { t } = useTranslation();
  return (
    <div className="min-h-[80vh] bg-[#FAFAFA] flex items-center justify-center px-4 py-12">
      <div className="max-w-275 w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="hidden lg:flex flex-col gap-4">
          <h2 className="text-[36px] font-semibold text-[#1F2937] font-poppins">
            {t("resetPassword.title")}
          </h2>
          <p className="text-gray-600 text-base">
            {t("resetPassword.subtitle")}
          </p>
          <img src={hero} alt="Food" className="w-full max-w-105" />
        </div>
        <ResetPasswordForm />
      </div>
    </div>
  );
};

export default ResetPassword;

