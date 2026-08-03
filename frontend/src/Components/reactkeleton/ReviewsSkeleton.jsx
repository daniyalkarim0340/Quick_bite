import React from "react";
import { ShimmerStyle, S } from "./Shimmer";

const ReviewCardSkeleton = () => (
  <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6 flex flex-col gap-4">
    <div className="flex gap-4">
      {/* User avatar */}
      <S className="w-12 h-12 rounded-full shrink-0" />

      {/* Name, rating and comment */}
      <div className="flex-1 space-y-3 min-w-0">
        <div className="flex justify-between items-start">
          <div className="space-y-1.5 flex-1">
            <S className="h-4 w-[35%]" />
            <S className="h-3 w-[20%]" />
          </div>
          <S className="h-7 w-12 rounded-lg shrink-0" />
        </div>
        <div className="space-y-2">
          <S className="h-3.5 w-full" />
          <S className="h-3.5 w-[85%]" />
        </div>
        <S className="h-3 w-20" />
      </div>
    </div>
  </div>
);

const ReviewsSkeleton = ({ count = 3, gridClass = "" }) => {
  const items = Array.from({ length: count });

  return (
    <>
      <ShimmerStyle />
      <div className={gridClass || "flex flex-col gap-4 mt-8"}>
        {items.map((_, i) => (
          <ReviewCardSkeleton key={i} />
        ))}
      </div>
    </>
  );
};

export default ReviewsSkeleton;
