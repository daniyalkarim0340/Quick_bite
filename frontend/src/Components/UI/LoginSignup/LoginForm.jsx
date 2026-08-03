import { useState } from "react";
import { useTranslation } from "react-i18next";
import Button from "../Button";
import btnimage from "../../../assets/homeassets/header/male.png";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../../../schemas/loginSchema";
import { authApi } from "../../../api/authapi";
import { api } from "../../../api/apiinstance";
import { useAuth } from "../../../context/AuthContext";
import Input from "../Input";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";

const LoginForm = () => {
  const { t } = useTranslation();
  const [serverError, setServerError] = useState("");
  const [showPassword, setShowPassword] = useState(false); // ✅ eye toggle state
  const { setAccessToken, setUser } = useAuth();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    reValidateMode: "onChange",
  });

  const onSubmit = async (values) => {
    setServerError("");
    try {
      const res = await authApi.login(values);
      if (res?.data?.accessToken) {
        setAccessToken(res.data.accessToken);
      }
      if (res?.data?.user) {
        setUser(res.data.user);
      }
    } catch (error) {
      const data = error?.response?.data;
      if (data?.errors && typeof data.errors === "object") {
        Object.entries(data.errors).forEach(([field, message]) => {
          setError(field, { type: "server", message: String(message) });
        });
        return;
      }
      setServerError(data?.message || t("login.networkError"));
    }
  };

  return (
    <section className="w-full max-w-130 bg-white shadow-lg rounded-2xl p-8">
      <h1 className="text-[28px] font-semibold text-[#1F2937] font-poppins mb-2">
        {t("login.welcomeBack")}
      </h1>
      <p className="text-sm text-gray-500 mb-6">
        {t("login.subtitle")}
      </p>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        {serverError && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {serverError}
          </div>
        )}
        <Input
          label={t("login.email")}
          type="email"
          placeholder="youremail@gmail.com"
          icon={Mail}
          error={errors.email?.message}
          {...register("email")}
          required
        />

        <Input
          label={t("login.password")}
          type={showPassword ? "text" : "password"}
          placeholder="••••••••"
          icon={Lock}
          error={errors.password?.message}
          {...register("password")}
          required
          endAdornment={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="p-2 text-gray-400 hover:text-orange-500 transition-colors"
              tabIndex={-1}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          }
        />

        <div className="flex justify-end">
          <Link
            to="/forgotpassword"
            className="text-sm font-medium text-[#E63946]"
          >
            {t("login.forgotPassword")}
          </Link>
        </div>

        <Button
          type="submit"
          loading={isSubmitting}
          text={isSubmitting ? t("login.loggingIn") : t("login.loginBtn")}
          img={btnimage}
          btnclass="w-full h-12 rounded-xl bg-[#1F2937] text-white flex items-center justify-center gap-2"
          imgclass="w-5 h-5"
          textclass="text-base font-medium"
        />
      </form>

      <Button
        type="button"
        onClick={() => {
          window.location.href = `${api.defaults.baseURL}/auth/google`;
        }}
        className="mt-4 w-full h-12 rounded-xl border border-gray-200 bg-white text-[#1F2937] flex items-center justify-center gap-2 hover:bg-gray-50"
      >
        <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#E63946" d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.8-5.5 3.8a6.3 6.3 0 0 1 0-12.6c1.8 0 3 .8 3.7 1.5l2.5-2.4C16.6 2.7 14.5 1.8 12 1.8A10.2 10.2 0 1 0 12 22.2c5.9 0 9.8-4.1 9.8-9.9 0-.7-.1-1.2-.2-1.7H12z" />
            <path fill="#2A9D8F" d="M23.8 12.3c0-.7-.1-1.2-.2-1.7H12v3.9h5.5c-.2 1.3-1.5 3.8-5.5 3.8-3.3 0-6-2.7-6-6.1 0-3.4 2.7-6.1 6-6.1 1.8 0 3 .8 3.7 1.5l2.5-2.4C16.6 2.7 14.5 1.8 12 1.8A10.2 10.2 0 1 0 12 22.2c5.9 0 9.8-4.1 9.8-9.9z" opacity=".001" />
            <path fill="#D62839" d="M5.2 14.3l-3.2 2.5A10.2 10.2 0 0 0 12 22.2c2.6 0 4.7-.8 6.2-2.2l-3-2.4c-.8.6-1.9 1.1-3.2 1.1a6.1 6.1 0 0 1 5.8-4.2z" />
            <path fill="#D62839" d="M2 7.4l3.1 2.3A6.1 6.1 0 0 1 12 6.1c1.8 0 3 .8 3.7 1.5l2.5-2.4C16.6 2.7 14.5 1.8 12 1.8a10.2 10.2 0 0 0-10 5.6z" />
        </svg>
        <span className="text-base font-medium">{t("login.continueGoogle")}</span>
      </Button>

      <div className="mt-6 text-sm text-center text-gray-600">
        {t("login.noAccount")}{" "}
        <Link to="/signup" className="text-[#E63946] font-medium">
          {t("login.signUp")}
        </Link>
      </div>
    </section>
  );
};

export default LoginForm;

