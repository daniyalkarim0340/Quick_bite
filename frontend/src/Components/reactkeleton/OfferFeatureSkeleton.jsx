import React from "react";
import { ShimmerStyle, S } from "./Shimmer";

const OfferCardContent = () => (
  <div className="p-5 flex flex-col gap-3">
    <S className="h-6 w-2/3" />
    <S className="h-4 w-1/3" />
    <S className="h-4 w-full" />
    <S className="h-4 w-5/6" />
    <div className="flex items-center justify-between pt-5 mt-2 border-t border-gray-200/50">
      <div className="flex flex-col gap-1">
        <S className="h-3 w-16" />
        <S className="h-7 w-28" />
      </div>
      <S className="h-11 w-32 rounded-2xl" />
    </div>
  </div>
);

const OfferFeatureSkeleton = () => (
  <>
    <ShimmerStyle />
    <div className="relative flex flex-col bg-gray-50 border border-gray-100 rounded-3xl overflow-hidden md:col-span-8">
      <S className="w-full h-52 sm:h-64 md:h-[350px] rounded-none" />
      <OfferCardContent />
    </div>
  </>
);

export default OfferFeatureSkeleton;
