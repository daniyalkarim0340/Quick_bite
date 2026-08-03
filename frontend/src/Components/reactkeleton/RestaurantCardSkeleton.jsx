import React from "react";
import { ShimmerStyle, S } from "./Shimmer";

const RestaurantCardItem = () => (
  <div
    className="
      flex border border-[#0000001A] bg-[#FAFAFA]
      rounded-[12px] shadow-md overflow-hidden
      w-full h-[245px]
    "
  >
    <div className="flex flex-col flex-1 pl-4 pt-[22px] pb-4 gap-2 min-w-0 justify-center">
      <S className="h-[20px] w-[68%]" />
      <S className="h-[12px] w-[95%]" />
      <S className="h-[12px] w-[80%]" />
      <S className="h-[12px] w-[60%]" />
      <S className="h-[18px] w-[30%] mt-[20px]" />
    </div>
    <div
      className="
        relative w-[42%] max-w-[203px] h-[199px]
        my-[24px] mr-4 rounded-xl flex-shrink-0 overflow-hidden
      "
    >
      <S className="w-full h-full rounded-[12px]" />
      <div
        className="
          absolute bottom-0 right-0
          w-[88px] h-[81px]
          sm:w-[97px] sm:h-[89px]
          bg-white rounded-tl-[45px] rounded-br-[12px]
          flex items-center justify-center
        "
      >
        <S className="w-[32px] h-[32px] sm:w-[49px] sm:h-[49px] rounded-full" />
      </div>
    </div>
  </div>
);

const RestaurantCardSkeleton = ({ count = 1, noWrapper = false, gridClass = "" }) => {
  const items = Array.from({ length: count });

  if (noWrapper) {
    return (
      <>
        <ShimmerStyle />
        {items.map((_, i) => <RestaurantCardItem key={i} />)}
      </>
    );
  }

  return (
    <>
      <ShimmerStyle />
      <div className={gridClass || "flex flex-col gap-4"}>
        {items.map((_, i) => <RestaurantCardItem key={i} />)}
      </div>
    </>
  );
};

export default RestaurantCardSkeleton;

