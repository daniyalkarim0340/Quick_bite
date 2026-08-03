import React from "react";
import { ShimmerStyle, S } from "./Shimmer";

const DetailPageElement = () => (
  <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden flex flex-col md:flex-row h-auto md:h-120">
    <div className="flex flex-col md:flex-row h-full w-full">
      {/* ── LEFT: text content ── */}
      <div className="flex-1 p-5 md:p-8 flex flex-col justify-between">
        <div>
          {/* Category badge */}
          <S className="h-[26px] w-[90px] rounded-full mb-4" />

          {/* Product name */}
          <S className="h-[34px] w-[70%] mb-2" />

          {/* Price */}
          <S className="h-[28px] w-[30%] mb-4" />

          {/* Description — 4 lines */}
          <div className="flex flex-col gap-2 mb-6">
            <S className="h-[13px] w-full" />
            <S className="h-[13px] w-[95%]" />
            <S className="h-[13px] w-[85%]" />
            <S className="h-[13px] w-[60%]" />
          </div>

          {/* Variant selector label */}
          <S className="h-[11px] w-[80px] mb-3" />

          {/* Variant buttons row */}
          <div className="flex flex-wrap gap-2">
            {[100, 90, 110].map((w, i) => (
              <S key={i} className="h-[38px] w-[90px] rounded-lg" />
            ))}
          </div>
        </div>

        {/* Divider + action buttons */}
        <div>
          <hr className="border-stone-100 my-4" />
          <div className="flex flex-col sm:flex-row gap-3">
            <S className="flex-1 h-[46px] rounded-xl" />
            <S className="flex-1 h-[46px] rounded-xl" />
          </div>
        </div>
      </div>

      {/* ── RIGHT: image block ── */}
      <div className="w-full md:w-96 shrink-0">
        <S className="w-full h-64 md:h-full rounded-none" />
      </div>
    </div>
  </div>
);

const DetailPageSkeleton = ({ count = 1, noWrapper = false, gridClass = "" }) => {
  const items = Array.from({ length: count });

  if (noWrapper) {
    return (
      <>
        <ShimmerStyle />
        {items.map((_, i) => <DetailPageElement key={i} />)}
      </>
    );
  }

  return (
    <>
      <ShimmerStyle />
      <div className={gridClass || "flex flex-col gap-4"}>
        {items.map((_, i) => <DetailPageElement key={i} />)}
      </div>
    </>
  );
};

export default DetailPageSkeleton;
