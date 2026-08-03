import React from "react";
import { ShimmerStyle, S } from "./Shimmer";

const EditOrderModalSkeleton = () => (
  <div className="space-y-5 w-full">
    <ShimmerStyle />
    {/* Status Skeleton */}
    <div className="bg-gray-50 rounded-2xl p-4 space-y-4">
      <S className="h-4 w-32" />
      <div className="flex flex-wrap gap-2">
        {[0, 1, 2, 3, 4].map((i) => (
          <S key={i} className="h-8 w-20 rounded-xl" />
        ))}
      </div>
    </div>

    {/* Payment Skeleton */}
    <div className="bg-gray-50 rounded-2xl p-4 space-y-4">
      <S className="h-4 w-24" />
      <div className="space-y-2">
        <S className="h-3 w-28" />
        <S className="h-8 w-48 rounded-xl" />
      </div>
      <div className="space-y-2">
        <S className="h-3 w-28" />
        <S className="h-10 w-full rounded-xl" />
      </div>
    </div>

    {/* Description Skeleton */}
    <div className="bg-gray-50 rounded-2xl p-4 space-y-3">
      <S className="h-4 w-32" />
      <S className="h-28 w-full rounded-xl" />
    </div>

    {/* Delivery Address Skeleton */}
    <div className="bg-gray-50 rounded-2xl p-4 space-y-4">
      <S className="h-4 w-36" />
      <div className="space-y-2">
        <S className="h-3 w-16" />
        <S className="h-10 w-full rounded-xl" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-2">
          <S className="h-3 w-12" />
          <S className="h-10 w-full rounded-xl" />
        </div>
        <div className="space-y-2">
          <S className="h-3 w-12" />
          <S className="h-10 w-full rounded-xl" />
        </div>
      </div>
    </div>
  </div>
);

export default EditOrderModalSkeleton;
