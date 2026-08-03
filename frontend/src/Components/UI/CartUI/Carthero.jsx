import React from "react";
import imagebager from "../../../assets/Resturantassets/resturanthero/Rectangle 44 (2).png";
import images from "../../../assets/Cartassets/herosection/1.png";
import { PiBicycleBold, PiClockBold, PiNotePencilBold } from "react-icons/pi";
import Button from "../Button";

const Carthero = () => {
  return (
    <section className="relative w-full max-w-[95%] lg:max-w-[1528px] h-auto lg:h-[477px] bg-[#FAFAFA] rounded-[12px] font-['Poppins'] text-black shadow-2xl mx-auto mt-[41px] flex flex-col md:flex-row lg:block overflow-hidden lg:overflow-visible">
      {/* Background Image Layer */}
      <div className="absolute inset-0 opacity-10 bg-[#FAFAFA] rounded-[12px] overflow-hidden -z-0">
        <img src={imagebager} alt="background" className="w-full h-full object-cover" />
      </div>

      {/* --- IMAGE & RATING SECTION --- */}
      {/* On sm/md: Stays at the top/right side. On lg: uses your fixed absolute positions. */}
      <div className="relative md:w-1/2 lg:w-auto lg:absolute lg:top-[57px] lg:left-[885px] z-10 flex justify-center mt-8 md:mt-0 px-4 lg:px-0 order-1 md:order-2">
        <div className="w-full max-w-[581px] h-[220px] sm:h-[280px] md:h-[320px] lg:h-[361px] rounded-[12px] overflow-hidden shadow-2xl bg-[#FAFAFAE5]">
          <img src={images} alt="Meal" className="w-full h-full object-cover" />
        </div>

        {/* Rating Card - Matches screenshot position */}
        <div className="absolute bottom-[-10px] left-[5%] sm:left-[15%] md:left-[-10%] lg:bottom-[-6px] lg:left-[-60px] w-[90px] h-[100px] md:w-[120px] md:h-[130px] lg:w-[140px] lg:h-[150px] bg-white rounded-[12px] shadow-xl flex flex-col items-center justify-center text-black z-30 border border-gray-50">
          <span className="text-[28px] md:text-[36px] lg:text-[48px] font-bold leading-none">3.4</span>
          <div className="text-yellow-400 text-xs md:text-xl my-1">★★★★☆</div>
          <span className="text-gray-500 text-[8px] md:text-[12px]">1,360 reviews</span>
        </div>
      </div>

      {/* --- STATUS BAR (Orange) --- */}
      {/* Centered on mobile/tablet to match figma screenshot */}
      <div className="relative md:absolute mx-auto md:mx-0 -mt-6 md:mt-0 mb-6 md:mb-0 md:bottom-[20px] lg:bottom-[-30px] md:left-[5%] lg:left-[1px] w-[260px] md:w-[300px] lg:w-[335px] h-[50px] lg:h-[61px] bg-[#E63946] rounded-[12px] flex items-center justify-center lg:justify-start px-6 lg:px-10 z-40 shadow-lg order-2 md:order-3">
        <PiClockBold className="w-[20px] lg:w-[29px] h-[20px] lg:h-[29px] text-white mr-3 lg:mr-4" />
        <span className="text-[14px] lg:text-[18px] font-semibold text-white">
          Open until 3:00 AM
        </span>
      </div>

      {/* --- TEXT CONTENT SECTION --- */}
      <div className="relative md:w-1/2 lg:w-auto lg:absolute lg:top-[100px] lg:left-[100px] px-6 lg:px-0 text-center md:text-left flex flex-col items-center md:items-start order-3 md:order-1 pb-10 md:pb-0">
        <p className="text-[14px] md:text-[16px] lg:text-[20px] font-normal leading-normal lg:leading-[66px] text-[#1F2937]">
          Desi Flavours with a blend of Italian aesthetics!
        </p>
        <h1 className="text-[28px] sm:text-[36px] md:text-[42px] lg:text-[54px] font-bold lg:font-semibold leading-tight lg:leading-[66px] mb-6 md:mb-8 lg:mb-10">
          Tandoori Pizza London
        </h1>

        <div className="flex flex-col gap-4 w-full sm:items-center md:items-start lg:flex-row text-white">
          <Button type="button" className="flex items-center justify-center lg:justify-start w-full sm:w-[300px] lg:w-[330px] h-[55px] lg:h-[63px] rounded-[120px] px-8 bg-[#1F2937]">
            <PiNotePencilBold className="w-[24px] lg:w-[34px] h-[24px] lg:h-[34px] mr-4 " />
            <span className="text-[14px] lg:text-[18px] font-semibold">
              Minimum Order 12 GBP
            </span>
          </Button>

          <Button type="button" className="flex items-center justify-center lg:justify-start w-full sm:w-[344px] lg:w-[344px] h-[55px] lg:h-[63px] rounded-[120px] px-8 bg-[#1F2937]">
            <PiBicycleBold className="w-[24px] lg:w-[34px] h-[24px] lg:h-[34px] mr-4 flex-shrink-0" />
            <span className="text-[14px] lg:text-[18px] font-semibold whitespace-nowrap">
              Delivery in 20-25 Minutes
            </span>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Carthero;
