import React from "react";
import { ShimmerStyle, S } from "./Shimmer";

const OrderDetailModalSkeleton = () => (
  <div className="space-y-6 w-full">
    <ShimmerStyle />
    {/* Customer Skeleton */}
    <div className="bg-gray-50 rounded-2xl p-4">
      <S className="h-3.5 w-20 mb-3" />
      <div className="flex items-center gap-3">
        <S className="w-10 h-10 rounded-full shrink-0" />
        <div className="space-y-1.5 flex-1">
          <S className="h-4 w-[40%]" />
          <S className="h-3 w-[60%]" />
        </div>
      </div>
    </div>

    {/* Items Skeleton */}
    <div>
      <S className="h-3.5 w-24 mb-3" />
      <div className="space-y-3">
        {[0, 1].map((i) => (
          <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
            <S className="w-12 h-12 rounded-xl shrink-0" />
            <div className="flex-1 space-y-2">
              <S className="h-4 w-[60%]" />
              <S className="h-3 w-[30%]" />
            </div>
            <div className="text-right shrink-0 space-y-1.5">
              <S className="h-4 w-16" />
              <S className="h-3 w-12" />
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Delivery Address Skeleton */}
    <div className="bg-gray-50 rounded-2xl p-4 space-y-3">
      <S className="h-3.5 w-28" />
      <div className="flex items-start gap-2">
        <S className="w-4 h-4 rounded-full mt-0.5 shrink-0" />
        <S className="h-4 w-[75%]" />
      </div>
    </div>

    {/* Payment Summary Skeleton */}
    <div className="bg-gray-50 rounded-2xl p-4 space-y-3">
      <S className="h-3.5 w-20 mb-1" />
      <div className="flex justify-between items-center">
        <S className="h-4 w-20" />
        <S className="h-5 w-28 rounded-full" />
      </div>
      <div className="flex justify-between items-center">
        <S className="h-4 w-24" />
        <S className="h-5 w-16 rounded-full" />
      </div>
      <div className="flex justify-between items-center pt-2 border-t border-gray-200 mt-2">
        <S className="h-4 w-24" />
        <S className="h-5 w-20" />
      </div>
    </div>
  </div>
);

export default OrderDetailModalSkeleton;
