import React from 'react'
import { useTranslation } from "react-i18next";
import { PiBicycleBold, PiClockBold, PiNotePencilBold } from "react-icons/pi";
import imagebager from "../../../../assets/Resturantassets/resturanthero/Rectangle 44 (2).png";
import Button from "../../Button";

const Restauranthero = () => {
  const { t } = useTranslation();
  return (
    <>
      {/* Container: Full width on mobile/tablet, fixed 1528px on lg */}
      <section className="relative w-full max-w-[95%] lg:w-[1528px] h-auto lg:h-[477px] bg-[#FAFAFA] rounded-[12px] font-['Poppins'] text-black shadow-2xl mx-auto mt-[41px] flex flex-col md:flex-row lg:block overflow-hidden lg:overflow-visible pb-10 lg:pb-0">

        {/* Background Image Layer */}
        <div className="absolute inset-0 opacity-10 bg-[#E5E7EBE5] rounded-[12px] overflow-hidden -z-0">
          <img
            src={imagebager}
            alt="background"
            className="w-full h-full object-cover"
          />
        </div>

        {/* 1. Image & Rating Card: Top on sm, Right on lg */}
        <div className="relative md:w-1/2 lg:w-auto lg:absolute lg:top-[57px] lg:left-[885px] z-10 flex justify-center mt-6 lg:mt-0 px-4 lg:px-0 order-1 lg:order-2">
          {/* Main Image */}
          <div className="w-full max-w-[581px] h-[220px] sm:h-[300px] lg:h-[361px] rounded-[12px] overflow-hidden shadow-2xl bg-[#FAFAFAE5]">
            <img
              src={imagebager}
              alt="Meal"
              className="w-full h-full object-cover z-10"
            />
          </div>

          {/* Rating Card */}
          <div className="absolute bottom-[-10px] left-[5%] sm:left-[10%] lg:bottom-[-6px] lg:left-[-60px] w-[90px] h-[100px] md:w-[120px] md:h-[130px] lg:w-[140px] lg:h-[150px] bg-white rounded-[12px] shadow-xl flex flex-col items-center justify-center text-black z-30 border border-gray-100">
            <span className="text-[28px] md:text-[36px] lg:text-[48px] font-bold leading-none">3.4</span>
            <div className="text-yellow-400 text-xs md:text-xl my-1">★★★★☆</div>
            <span className="text-gray-500 text-[8px] md:text-[12px]">1,360 {t("home.restaurant.hero.reviews")}</span>
          </div>
        </div>

        {/* 2. Orange Status Bar: Centered on sm/md, Absolute on lg */}
        <div className="relative md:absolute mx-auto md:mx-0 -mt-6 md:mt-0 mb-6 md:mb-0 md:bottom-[20px] lg:bottom-[-30px] md:left-[5%] lg:left-[1px] w-[260px] md:w-[300px] lg:w-[335px] h-[50px] lg:h-[61px] bg-[#E63946] rounded-[12px] flex items-center justify-center lg:justify-start px-6 lg:px-10 z-40 shadow-lg order-2 lg:order-3">
          <PiClockBold className="w-[20px] lg:w-[29px] h-[20px] lg:h-[29px] text-white mr-3 lg:mr-4 z-10" />
          <span className="text-[14px] lg:text-[18px] font-semibold text-white z-10">
            {t("home.restaurant.hero.openUntil", { time: "3:00 AM" })}
          </span>
        </div>

        {/* 3. Text Content Section */}
        <div className="relative md:w-1/2 lg:w-auto lg:absolute lg:top-[100px] lg:left-[100px] px-6 lg:px-0 text-center md:text-left flex flex-col items-center md:items-start order-3 lg:order-1">
          <p className="text-[16px] lg:text-[20px] font-normal leading-snug lg:leading-[66px] z-10">{t("home.restaurant.hero.tagline")}</p>
          <h1 className="text-[28px] sm:text-[36px] md:text-[44px] lg:text-[54px] font-semibold leading-tight lg:leading-[66px] mb-6 lg:mb-10 z-10">
            McDonald’s East London
          </h1>

          <div className="flex flex-col sm:flex-row lg:flex-row gap-4 text-[#FFFFFF] w-full sm:justify-center lg:justify-start">
            <Button type="button" className="flex items-center justify-center lg:justify-start w-full sm:w-[300px] lg:w-[330px] h-[55px] lg:h-[63px] border border-white rounded-[120px] px-6 lg:px-8 bg-[#1F2937] z-10">
              <PiNotePencilBold className="w-[24px] lg:w-[34px] h-[24px] lg:h-[34px] mr-3 lg:mr-4 " />
              <span className="text-[14px] lg:text-[18px] font-semibold ">{t("home.restaurant.hero.minOrder", { amount: "12" })}</span>
            </Button>

            <Button type="button" className="flex items-center justify-center lg:justify-start w-full sm:w-[300px] lg:w-[344px] h-[55px] lg:h-[63px] border border-white rounded-[120px] px-6 lg:px-8 bg-[#1F2937]">
              <PiBicycleBold className="w-[24px] lg:w-[34px] h-[24px] lg:h-[34px] mr-3 lg:mr-4 flex-shrink-0" />
              <span className="text-[14px] lg:text-[18px] font-semibold whitespace-nowrap z-10">
                {t("home.restaurant.hero.deliveryTime", { time: "20-25" })}
              </span>
            </Button>
          </div>
        </div>

      </section>
    </>
  );
};

export default Restauranthero;

