import React from "react";

const Cartsearch = ({ value = "", onChange }) => {
  return (
    <>
      {/* --- MOBILE & TABLET VIEW (Responsive & Compact) --- */}
      <div className=" justify-center items-center lg:hidden w-full mt-6 mb-4 px-4">
        <div className="flex flex-col gap-4 items-center">
          {/* Search Container for Mobile */}
          <div className="relative w-full max-w-[440px]">
            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 text-lg">
              🔍
            </span>
            <input
              type="text"
              value={value}
              onChange={onChange}
              placeholder="Search from menu..."
              className="w-full h-[50px] pl-12 pr-6 rounded-full border border-gray-300 font-poppins text-[14px] outline-none"
            />
          </div>

          {/* - font-normal: Makes font regular.
              - text-[14px]: Smaller font size.
              - whitespace-nowrap: Keeps text in a single line.
          */}
          <h1 className="font-poppins font-normal text-black text-[14px] text-center whitespace-nowrap overflow-hidden text-ellipsis">
            Order from Tandoori Pizza London
          </h1>
        </div>
      </div>

      {/* --- DESKTOP VIEW (EXACTLY YOUR ORIGINAL CODE FOR LG+) --- */}
      <div className="hidden lg:block w-full mt-[64px] mb-[42px] bg-white pt-12 pb-8">
        <div className="max-w-[1538px] mx-auto px-4 flex items-center justify-between gap-4">
          <h1 className=" ml-10 font-poppins font-semibold text-black text-[32px] whitespace-nowrap">
            Order from Tandoori Pizza London
          </h1>

          <div className="relative w-full max-w-[440px]">
            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 text-lg pointer-events-none">
              🔍
            </span>

            <input
              type="text"
              value={value}
              onChange={onChange}
              placeholder="Search from menu..."
              className="w-93.5 h-[58px] pl-14 pr-6 rounded-full border border-gray-300 font-poppins text-[16px] outline-none focus:border-black transition-colors placeholder:text-gray-600 placeholder-opacity-100"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Cartsearch;
