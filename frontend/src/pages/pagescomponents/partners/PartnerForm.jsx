import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { User, Mail, Phone, MapPin, Building2 } from "lucide-react";
import Button from "../../../Components/UI/Button";
import Input from "../../../Components/UI/Input";
import { Partneradmin } from "../../../api/adminapis/partnerapi";
import { partnerSchema } from "./partnerSchema";
import { handlePhoneKeyDown, handlePhonePaste, normalizePhone } from "./handlers";

const PartnerForm = ({ onSuccess, onError }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(partnerSchema),
  });

  const onSubmit = async (data) => {
    if (!navigator.onLine) {
      onError(
        "No Internet Connection",
        "You appear to be offline. Please check your Wi-Fi or mobile data and try again.",
      );
      return;
    }

    const { agreedToTerms: _agreedToTerms, bio: _bio, phone, ...rest } = data;
    const payload = {
      ...rest,
      phone: normalizePhone(phone),
    };

    try {
      await Partneradmin.CreatePartner(payload);
      onSuccess();
    } catch (error) {
      console.error("Partner registration error:", error);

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

      onError(errorTitle, errorMessage);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" autoComplete="off">
      {/* Name row */}
      <div className="grid md:grid-cols-2 gap-5">
        <Input
          label="First Name"
          placeholder="First name"
          icon={User}
          error={errors.firstName}
          {...register("firstName")}
          autoComplete="off"
        />
        <Input
          label="Last Name"
          placeholder="Last name"
          icon={User}
          error={errors.lastName}
          {...register("lastName")}
          autoComplete="off"
        />
      </div>

      {/* Contact row */}
      <div className="grid md:grid-cols-2 gap-5">
        <Input
          label="Email Address"
          type="email"
          placeholder="hello@example.com"
          icon={Mail}
          error={errors.email}
          {...register("email")}
          autoComplete="off"
        />

        <div className="flex flex-col">
          <Input
            label="Phone Number"
            type="tel"
            inputMode="numeric"
            placeholder="03001234567"
            icon={Phone}
            error={errors.phone}
            {...register("phone")}
            onKeyDown={handlePhoneKeyDown}
            onPaste={handlePhonePaste}
            maxLength={13}
            autoComplete="off"
          />
          <p className="text-[11px] text-gray-400 ml-1 mt-1">
            Format: 03001234567 or +923001234567 · Jazz/Zong/Warid/Ufone/Telenor
          </p>
        </div>
      </div>

      {/* Address */}
      <Input
        label="Address"
        placeholder="e.g. House 5, Street 3, Lahore"
        icon={MapPin}
        error={errors.address}
        {...register("address")}
        autoComplete="off"
      />

      {/* Business Name + Business Type */}
      <div className="grid md:grid-cols-2 gap-5">
        <Input
          label="Business Name"
          placeholder="e.g. Neon Pizza"
          icon={Building2}
          error={errors.businessName}
          {...register("businessName")}
          autoComplete="off"
        />
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-gray-600 tracking-wide uppercase ml-1">
            Business Type
          </label>
          <select 
            {...register("businessType")} 
            className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl py-3.5 px-5 outline-none 
                       focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 focus:bg-white
                       transition-all duration-300 text-sm appearance-none cursor-pointer"
          >
            <option value="">Select Business Type</option>
            <option value="Restaurant">Restaurant</option>
            <option value="Cafe">Cafe</option>
            <option value="Bakery">Bakery</option>
            <option value="Grocery">Grocery</option>
            <option value="Pharmacy">Pharmacy</option>
            <option value="Other">Other</option>
          </select>
          {errors.businessType && (
            <p className="text-xs text-red-500 ml-1">{errors.businessType.message}</p>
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
          I agree to the{" "}
          <span className="text-[#E63946] underline font-semibold cursor-pointer">
            Terms of Service
          </span>{" "}
          and{" "}
          <span className="text-[#E63946] underline font-semibold cursor-pointer">
            Privacy Policy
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
        loading={isSubmitting}
        className="w-full py-3 bg-[#E63946] hover:bg-[#D62839] text-white font-semibold rounded-full
                   shadow-sm disabled:opacity-60 flex justify-center items-center gap-2 transition-all"
      >
        {isSubmitting ? "Submitting..." : "Submit Partnership Application"}
      </Button>
    </form>
  );
};

export default PartnerForm;

