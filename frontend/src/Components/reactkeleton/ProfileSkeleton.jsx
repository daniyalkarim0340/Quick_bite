import React from "react";
import { ShimmerStyle, S } from "./Shimmer";

const ProfileSkeleton = () => (
  <div className="flex flex-col lg:flex-row min-h-screen bg-[#FAFAFA] gap-0 w-full">
    <ShimmerStyle />
    {/* Sidebar Skeleton */}
    <div className="w-full lg:w-80 bg-white border-r border-gray-100 flex flex-col shrink-0">
      <div className="p-6 border-b border-gray-100 flex flex-col items-center text-center">
        <S className="w-20 h-20 rounded-full mb-3" />
        <S className="h-5 w-32 mb-1" />
        <S className="h-3.5 w-44" />
      </div>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <S className="h-10 w-full rounded-xl" />
        <S className="h-10 w-full rounded-xl" />
        <S className="h-10 w-full rounded-xl" />
      </div>
    </div>

    {/* Main Content Skeleton */}
    <main className="flex-grow p-8 lg:p-16">
      <div className="max-w-3xl space-y-6">
        <div className="flex items-center gap-4">
          <S className="w-16 h-16 rounded-full shrink-0" />
          <div className="space-y-2">
            <S className="h-5 w-40" />
            <S className="h-3.5 w-60" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <S className="h-3 w-16" />
            <S className="h-10 w-full rounded-xl" />
          </div>
          <div className="space-y-2">
            <S className="h-3 w-16" />
            <S className="h-10 w-full rounded-xl" />
          </div>
          <div className="space-y-2">
            <S className="h-3 w-16" />
            <S className="h-10 w-full rounded-xl" />
          </div>
          <div className="space-y-2">
            <S className="h-3 w-16" />
            <S className="h-10 w-full rounded-xl" />
          </div>
        </div>

        <div className="pt-4">
          <S className="h-11 w-32 rounded-xl" />
        </div>
      </div>
    </main>
  </div>
);

export default ProfileSkeleton;

