import React from "react";
import { ShimmerStyle, S } from "./Shimmer";

const TrackOrderElement = () => (
  <div className="space-y-6 w-full">
    {/* Status badge centered */}
    <div className="flex justify-center">
      <S className="h-[36px] w-[200px] rounded-full" />
    </div>

    {/* Progress steps */}
    <div className="flex items-center justify-between mt-4">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="flex items-center flex-1">
          <div className="flex flex-col items-center">
            <S className="w-8 h-8 rounded-full" />
            <S className="h-[12px] w-[50px] mt-2" />
          </div>
          {i < 3 && <S className="flex-1 h-0.5 mx-1 mb-5" />}
        </div>
      ))}
    </div>

    {/* Order summary box */}
    <div className="bg-gray-50 p-5 rounded-xl space-y-3">
      <S className="h-[14px] w-[60%]" />
      <S className="h-[14px] w-[50%]" />
      <S className="h-[14px] w-[40%]" />
      <S className="h-[14px] w-[55%]" />
    </div>

    {/* Items list box */}
    <div className="bg-gray-50 p-5 rounded-xl space-y-4">
      <div className="flex justify-between">
        <S className="h-[16px] w-[80px]" />
        <S className="h-[12px] w-[60px]" />
      </div>
      {[0, 1].map((i) => (
        <div key={i} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
          <S className="h-[14px] w-[150px]" />
          <S className="h-[14px] w-[60px]" />
        </div>
      ))}
    </div>

    {/* Reset button */}
    <S className="w-full h-[48px] rounded-xl" />
  </div>
);

const TrackOrderSkeleton = ({ count = 1, noWrapper = false, gridClass = "" }) => {
  const items = Array.from({ length: count });

  if (noWrapper) {
    return (
      <>
        <ShimmerStyle />
        {items.map((_, i) => <TrackOrderElement key={i} />)}
      </>
    );
  }

  return (
    <>
      <ShimmerStyle />
      <div className={gridClass || "flex flex-col gap-4"}>
        {items.map((_, i) => <TrackOrderElement key={i} />)}
      </div>
    </>
  );
};

export default TrackOrderSkeleton;
