import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Button from "../Button";
import btnimage from "../../../assets/homeassets/header/male.png";
import { resetPasswordSchema } from "../../../schemas/resetPasswordSchema";
import { authApi } from "../../../api/authapi";

const ResetPasswordForm = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { token: paramToken } = useParams();
  const [searchParams] = useSearchParams();
  const rawToken = paramToken || searchParams.get("token") || "";
  const token = decodeURIComponent(rawToken).trim();
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(resetPasswordSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values) => {
    setServerError("");
    setSuccessMessage("");

    if (!token) {
      setServerError(t("resetPassword.missingToken"));
      return;
    }

    try {
      await authApi.resetPassword(token, { newPassword: values.newPassword });
      setSuccessMessage(t("resetPassword.successMessage"));
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (error) {
      const data = error?.response?.data;
      if (data?.errors && typeof data.errors === "object") {
        Object.entries(data.errors).forEach(([field, message]) => {
          setError(field, { type: "server", message: String(message) });
        });
        return;
      }
      setServerError(data?.message || t("resetPassword.networkError"));
    }
  };

  return (
    <section className="w-full max-w-130 bg-white shadow-lg rounded-2xl p-8">
      <h1 className="text-[28px] font-semibold text-[#1F2937] font-poppins mb-2">
        {t("resetPassword.resetPassword")}
      </h1>
      <p className="text-sm text-gray-500 mb-6">
        {t("resetPassword.createNewPassword")}
      </p>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        {serverError && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {serverError}
          </div>
        )}
        {successMessage && (
          <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            {successMessage}
          </div>
        )}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-[#1F2937]">
            {t("resetPassword.newPassword")}
          </label>
          <input
            type="password"
            name="newPassword"
            {...register("newPassword")}
            placeholder={t("resetPassword.passwordPlaceholder")}
            className="h-12 px-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#E63946]"
            required
          />
          {errors.newPassword?.message && (
            <span className="text-xs text-red-600">
              {errors.newPassword.message}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-[#1F2937]">
            {t("resetPassword.confirmPassword")}
          </label>
          <input
            type="password"
            name="confirmPassword"
            {...register("confirmPassword")}
            placeholder={t("resetPassword.passwordPlaceholder")}
            className="h-12 px-4 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#E63946]"
            required
          />
          {errors.confirmPassword?.message && (
            <span className="text-xs text-red-600">
              {errors.confirmPassword.message}
            </span>
          )}
        </div>

        <Button
          type="submit"
          loading={isSubmitting}
          text={isSubmitting ? t("resetPassword.updating") : t("resetPassword.updatePassword")}
          img={btnimage}
          btnclass="w-full h-12 rounded-xl bg-[#1F2937] text-white flex items-center justify-center gap-2"
          imgclass="w-5 h-5"
          textclass="text-base font-medium"
        />
      </form>

      <div className="mt-6 text-sm text-center text-gray-600">
        {t("resetPassword.rememberedPassword")}{" "}
        <Link to="/login" className="text-[#E63946] font-medium">
          {t("resetPassword.logIn")}
        </Link>
      </div>
    </section>
  );
};

export default ResetPasswordForm;

