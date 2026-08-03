import React from "react";
import { useTranslation } from "react-i18next";

const Track = () => {
  const { t } = useTranslation();
  return (
    <div className="w-full flex justify-center py-10 mb-[45px] px-4 lg:px-0">
      <div className="flex flex-col lg:flex-row items-center justify-between bg-[#E63946] w-full max-w-[1528px] lg:h-[158px] rounded-[12px] py-10 lg:py-0 px-6 lg:px-[60px] text-white font-['Poppins'] shadow-xl">

        {/* Section 1: Registered Riders */}
        <div className="flex flex-col items-center justify-center w-full lg:w-[216px] h-auto lg:h-[90px]">
          <span className="text-[48px] md:text-[54px] lg:text-[64px] font-light leading-tight lg:leading-[38px] mb-2 lg:mb-4">
            546+
          </span>
          <span className="text-[14px] md:text-[16px] lg:text-[18px] font-bold text-center uppercase tracking-tight">
            {t("home.track.riders")}
          </span>
        </div>

        <div className="my-6 lg:my-0 w-[150px] lg:w-[1px] h-[1px] lg:h-[100px] bg-white opacity-40"></div>

        {/* Section 2: Orders Delivered */}
        <div className="flex flex-col items-center justify-center w-full lg:w-[286px] h-auto lg:h-[90px]">
          <span className="text-[48px] md:text-[54px] lg:text-[64px] font-light leading-tight lg:leading-[38px] mb-2 lg:mb-4">
            789,900+
          </span>
          <span className="text-[14px] md:text-[16px] lg:text-[18px] font-bold text-center uppercase tracking-tight">
            {t("home.track.delivered")}
          </span>
        </div>

        <div className="my-6 lg:my-0 w-[150px] lg:w-[1px] h-[1px] lg:h-[100px] bg-white opacity-40"></div>

        {/* Section 3: Restaurants Partnered */}
        <div className="flex flex-col items-center justify-center w-full lg:w-[281px] h-auto lg:h-[90px]">
          <span className="text-[48px] md:text-[54px] lg:text-[64px] font-light leading-tight lg:leading-[38px] mb-2 lg:mb-4">
            690+
          </span>
          <span className="text-[14px] md:text-[16px] lg:text-[18px] font-bold text-center uppercase tracking-tight">
            {t("home.track.partnered")}
          </span>
        </div>

        <div className="my-6 lg:my-0 w-[150px] lg:w-[1px] h-[1px] lg:h-[100px] bg-white opacity-40"></div>

        {/* Section 4: Food Items */}
        <div className="flex flex-col items-center justify-center w-full lg:w-[219px] h-auto lg:h-[90px]">
          <span className="text-[48px] md:text-[54px] lg:text-[64px] font-light leading-tight lg:leading-[38px] mb-2 lg:mb-4">
            17,457+
          </span>
          <span className="text-[14px] md:text-[16px] lg:text-[18px] font-bold text-center uppercase tracking-tight">
            {t("home.track.items")}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Track;
