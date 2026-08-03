import React from "react";
import { ShimmerStyle, S } from "./Shimmer";

const FoodCardItem = () => (
  <div
    className="
      w-full max-w-[754px] bg-white rounded-[12px]
      shadow-[5px_5px_34px_0px_#00000040]
      px-4 sm:px-[27px] py-6
      flex flex-col lg:flex-row
      min-h-[403px] mb-[32px]
    "
  >
    <div className="flex-1">
      <S className="h-[24px] w-[45%] mt-[28px]" />
      <div className="flex items-center gap-1 mt-2">
        {[0, 1, 2].map((i) => (
          <S key={i} className="w-[20px] h-[20px] rounded-full" />
        ))}
      </div>
      <div className="flex flex-col gap-2 mt-[27px] mb-[36px] max-w-[315px]">
        <S className="h-[14px] w-full" />
        <S className="h-[14px] w-[88%]" />
        <S className="h-[14px] w-[70%]" />
      </div>
      <div className="flex flex-wrap gap-[10px]">
        <S className="h-[40px] w-[90px] rounded-lg" />
        <S className="h-[40px] w-[90px] rounded-lg" />
        <S className="h-[40px] w-[90px] rounded-lg" />
      </div>
    </div>
    <div
      className="
        flex justify-center items-center
        mt-6 mb-[20px]
        lg:mt-0 lg:-ml-[500px] lg:mb-[130px]
        shrink-0
      "
    >
      <S className="w-[191px] h-[191px] rounded-full" />
    </div>
  </div>
);

const FoodCardSkeleton = ({ count = 1, noWrapper = false, gridClass = "" }) => {
  const items = Array.from({ length: count });

  if (noWrapper) {
    return (
      <>
        <ShimmerStyle />
        {items.map((_, i) => <FoodCardItem key={i} />)}
      </>
    );
  }

  return (
    <>
      <ShimmerStyle />
      <div className={gridClass || "flex flex-col gap-4"}>
        {items.map((_, i) => <FoodCardItem key={i} />)}
      </div>
    </>
  );
};

export default FoodCardSkeleton;
