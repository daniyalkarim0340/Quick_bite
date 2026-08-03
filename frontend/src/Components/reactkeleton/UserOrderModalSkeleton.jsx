import React from "react";
import { ShimmerStyle, S } from "./Shimmer";

const UserOrderModalSkeleton = () => (
  <div className="space-y-3 w-full">
    <ShimmerStyle />
    {[0, 1, 2].map((i) => (
      <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
        <div className="space-y-1.5 flex-1">
          <S className="h-4 w-24" />
          <S className="h-3 w-28" />
        </div>
        <div className="text-right shrink-0 space-y-1.5">
          <S className="h-4 w-16" />
          <S className="h-4 w-12 rounded-full" />
        </div>
      </div>
    ))}
  </div>
);

export default UserOrderModalSkeleton;
