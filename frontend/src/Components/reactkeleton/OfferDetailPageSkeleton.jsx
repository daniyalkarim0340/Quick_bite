import React from "react";
import { ShimmerStyle, S } from "./Shimmer";

const OfferDetailPageElement = () => (
  <div className="bg-white rounded-2xl shadow border flex flex-col md:flex-row overflow-hidden w-full">
    {/* ── LEFT ── */}
    <div className="flex-1 p-6 flex flex-col justify-between">
      <div>
        {/* Discount badge */}
        <S className="h-[26px] w-[80px] rounded-full mb-4" />

        {/* Title */}
        <S className="h-[30px] w-[65%] mb-2" />

        {/* Description lines */}
        <div className="flex flex-col gap-2 mb-6">
          <S className="h-[13px] w-full" />
          <S className="h-[13px] w-[80%]" />
        </div>

        {/* Product rows — 2 items */}
        {[0, 1].map((i) => (
          <div
            key={i}
            className="flex items-center gap-3 bg-gray-50 p-3 rounded mb-2"
          >
            {/* Thumbnail */}
            <S className="w-12 h-12 rounded flex-shrink-0" />

            {/* Name + price pair */}
            <div className="flex flex-col gap-2 flex-1">
              <S className="h-[14px] w-[55%]" />
              <div className="flex gap-2">
                <S className="h-[12px] w-[50px]" />
                <S className="h-[12px] w-[60px]" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Action buttons */}
      <div className="mt-6 flex flex-col gap-3">
        <S className="h-[46px] rounded-xl" />
        <S className="h-[46px] rounded-xl" />
      </div>
    </div>

    {/* ── RIGHT: image block ── */}
    <div className="w-full md:w-80 shrink-0">
      <S className="w-full h-64 md:h-full min-h-[320px] rounded-none" />
    </div>
  </div>
);

const OfferDetailPageSkeleton = ({ count = 1, noWrapper = false, gridClass = "" }) => {
  const items = Array.from({ length: count });

  if (noWrapper) {
    return (
      <>
        <ShimmerStyle />
        {items.map((_, i) => <OfferDetailPageElement key={i} />)}
      </>
    );
  }

  return (
    <>
      <ShimmerStyle />
      <div className={gridClass || "flex flex-col gap-4"}>
        {items.map((_, i) => <OfferDetailPageElement key={i} />)}
      </div>
    </>
  );
};

export default OfferDetailPageSkeleton;
