import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { postalCodeSchema } from "../../../../schemas/postalCodeSchema";
import { postalCode } from "../../../../api/postal";
import { useTranslation } from "react-i18next";
import Button from "../../Button";
import Input from "../../Input";
import { MapPin, Search } from "lucide-react";

const Inputbtn = ({ divclass, onSuccess, onError }) => {
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(postalCodeSchema),
    defaultValues: { postal_code: "" }, // must match schema
  });

  const submitHandler = async (data) => {
    try {
      const response = await postalCode.postCode({
        postal_code: data.postal_code, // send string
      });
      onSuccess?.(response?.data);
    } catch (err) {
      onError?.(err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(submitHandler)}
      className={`${divclass} relative flex items-center w-full max-w-110 mt-6`}
    >
      <Input
        placeholder={t("home.hero.postcodePlaceholder", "e.g. 12345")}
        inputClassName="!h-14.5 md:!h-16.25 !rounded-full !pl-12 !pr-20 md:!pr-44 !text-lg !shadow-xl !border-gray-100 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        icon={MapPin}
        type="number"
        error={errors.postal_code}
        {...register("postal_code")}
        endAdornment={
          <Button
            type="submit"
            className="md:relative bg-[#E63946] h-11 w-11 md:w-36 md:h-13 rounded-full flex items-center justify-center text-white cursor-pointer hover:bg-[#D62839] transition-all"
            disabled={isSubmitting}
          >
            <span className="hidden md:block font-bold">{t("topbar.search")}</span>
            <span className="block md:hidden">
              <Search size={22} strokeWidth={3} />
            </span>
          </Button>
        }
      />
    </form>
  );
};

export default Inputbtn;
