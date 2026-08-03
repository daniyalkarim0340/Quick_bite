import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { User, Mail, Phone, MapPin } from "lucide-react";
import Button from "../../../Components/UI/Button";
import Input from "../../../Components/UI/Input";
import { Rideradmin } from "../../../api/adminapis/riderapi";
import { riderSchema } from "./riderSchema";
import { handlePhoneKeyDown, handlePhonePaste } from "./handlers";

const RiderForm = ({ vehicleType, onSuccess, onError, t }) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(riderSchema),
    defaultValues: { vehicleType: "E-Bike" },
  });

  // Sync parent's vehicle selector state to form value
  useEffect(() => {
    setValue("vehicleType", vehicleType);
  }, [vehicleType, setValue]);

  const onSubmit = async (data) => {
    if (!navigator.onLine) {
      onError(
        "No Internet Connection",
        "You appear to be offline. Please check your Wi-Fi or mobile data and try again.",
      );
      return;
    }

    try {
      await Rideradmin.CreateRider(data);
      onSuccess();
      reset();
    } catch (error) {
      console.error("Rider registration error:", error);

      let errorTitle = "Something Went Wrong";
      let errorMessage =
        "We could not complete your registration. Please try again.";

      const status = error?.response?.status;
      const serverMsg =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "";

      if (
        !status &&
        (error?.code === "ERR_NETWORK" ||
          error?.message?.toLowerCase().includes("network"))
      ) {
        errorTitle = "Network Error";
        errorMessage =
          "Could not reach the server. Check your connection or try again in a moment.";
      } else if (status === 400) {
        errorTitle = "Invalid Information";
        errorMessage =
          serverMsg ||
          "Some of the information you entered was rejected. Please review the form and try again.";
      } else if (status === 409) {
        errorTitle = "Already Registered";
        errorMessage =
          serverMsg ||
          "An account with this email or phone number already exists. Try logging in instead.";
      } else if (status === 422) {
        errorTitle = "Validation Failed";
        errorMessage =
          serverMsg ||
          "One or more fields failed server-side validation. Please review your details.";
      } else if (status === 429) {
        errorTitle = "Too Many Attempts";
        errorMessage =
          "You have submitted too many requests. Please wait a few minutes and try again.";
      } else if (status >= 500) {
        errorTitle = "Server Error";
        errorMessage =
          "Our server is having trouble right now. This is not your fault — please try again in a moment.";
      } else if (serverMsg) {
        errorMessage = serverMsg;
      }

      onError(errorTitle, errorMessage, handleSubmit(onSubmit));
    }
  };

  return (
    <section id="registration-form" className="py-10 px-4 bg-gray-50">
      <div className="w-full max-w-5xl mx-auto">
        <p className="text-sm text-gray-400 mb-6">
          {t("home.riderRegistration.form.subtitle")} —{" "}
          <span className="font-medium text-gray-600">
            {t("home.riderRegistration.form.title")}
          </span>
        </p>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-10">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Name row */}
            <div className="grid md:grid-cols-2 gap-5">
              <Input
                label={t("home.riderRegistration.form.firstName")}
                placeholder={t("home.riderRegistration.form.placeholder.firstName")}
                icon={User}
                error={errors.firstName}
                {...register("firstName")}
              />
              <Input
                label={t("home.riderRegistration.form.lastName")}
                placeholder={t("home.riderRegistration.form.placeholder.lastName")}
                icon={User}
                error={errors.lastName}
                {...register("lastName")}
              />
            </div>

            {/* Contact row */}
            <div className="grid md:grid-cols-2 gap-5">
              <Input
                label={t("home.riderRegistration.form.email")}
                type="email"
                placeholder={t("home.riderRegistration.form.placeholder.email")}
                icon={Mail}
                error={errors.email}
                {...register("email")}
              />

              <div className="flex flex-col">
                <Input
                  label={t("home.riderRegistration.form.phone")}
                  type="tel"
                  inputMode="numeric"
                  icon={Phone}
                  error={errors.phone}
                  {...register("phone")}
                  onKeyDown={handlePhoneKeyDown}
                  onPaste={handlePhonePaste}
                  maxLength={13}
                  placeholder="03001234567"
                />
                <p className="text-[11px] text-gray-400 mt-1 ml-1">
                  Jazz 030x · Zong 031x · Warid 032x · Ufone 033x · Telenor 034x
                </p>
              </div>
            </div>

            {/* Address */}
            <Input
              label={t("home.riderRegistration.form.address")}
              placeholder={t("home.riderRegistration.form.placeholder.address")}
              icon={MapPin}
              error={errors.address}
              {...register("address")}
            />

            {/* Experience + Availability */}
            <div className="grid md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-600 tracking-wide uppercase ml-1">
                  {t("home.riderRegistration.form.experience")}
                </label>
                <select
                  {...register("experience")}
                  className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl py-3.5 px-5 outline-none
                             focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 focus:bg-white
                             transition-all duration-300 text-sm appearance-none cursor-pointer"
                >
                  <option value="">
                    {t("home.riderRegistration.form.selectExperience")}
                  </option>
                  <option value="No experience">
                    {t("home.riderRegistration.form.noExperience")}
                  </option>
                  <option value="Some experience">
                    {t("home.riderRegistration.form.someExperience")}
                  </option>
                  <option value="Experienced driver">
                    {t("home.riderRegistration.form.experiencedDriver")}
                  </option>
                  <option value="Professional driver">
                    {t("home.riderRegistration.form.professionalDriver")}
                  </option>
                </select>
                {errors.experience && (
                  <p className="text-xs text-red-500 ml-1">
                    {errors.experience.message}
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-600 tracking-wide uppercase ml-1">
                  {t("home.riderRegistration.form.availability")}
                </label>
                <select
                  {...register("availability")}
                  className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl py-3.5 px-5 outline-none
                             focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 focus:bg-white
                             transition-all duration-300 text-sm appearance-none cursor-pointer"
                >
                  <option value="">
                    {t("home.riderRegistration.form.selectAvailability")}
                  </option>
                  <option value="Weekends only">
                    {t("home.riderRegistration.form.weekendsOnly")}
                  </option>
                  <option value="Evenings only">
                    {t("home.riderRegistration.form.eveningsOnly")}
                  </option>
                  <option value="Part-time (20-30 hrs/week)">
                    {t("home.riderRegistration.form.partTime")}
                  </option>
                  <option value="Full-time (40+ hrs/week)">
                    {t("home.riderRegistration.form.fullTime")}
                  </option>
                  <option value="Flexible schedule">
                    {t("home.riderRegistration.form.flexibleSchedule")}
                  </option>
                </select>
                {errors.availability && (
                  <p className="text-xs text-red-500 ml-1">
                    {errors.availability.message}
                  </p>
                )}
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-3 p-4 bg-orange-50 border border-orange-200 rounded-xl">
              <input
                {...register("agreedToTerms")}
                type="checkbox"
                className="mt-0.5 h-4 w-4 accent-[#E63946] cursor-pointer"
              />
              <p className="text-sm text-gray-600">
                {t("home.riderRegistration.form.terms")}{" "}
                <span className="text-[#E63946] underline font-semibold cursor-pointer">
                  {t("home.riderRegistration.form.termsOfService")}
                </span>{" "}
                {t("home.riderRegistration.form.and")}{" "}
                <span className="text-[#E63946] underline font-semibold cursor-pointer">
                  {t("home.riderRegistration.form.privacyPolicy")}
                </span>
                .
              </p>
            </div>
            {errors.agreedToTerms && (
              <p className="text-xs text-red-500 -mt-4">
                {errors.agreedToTerms.message}
              </p>
            )}

            {/* Submit */}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-[#E63946] hover:bg-[#D62839] text-white font-semibold rounded-full
                         shadow-sm disabled:opacity-60 flex justify-center items-center gap-2 transition-all"
              loading={isSubmitting}
            >
              {isSubmitting
                ? t("home.riderRegistration.form.submitting")
                : t("home.riderRegistration.form.submit")}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default RiderForm;

