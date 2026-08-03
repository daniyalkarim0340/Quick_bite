import React from "react";
import { ShimmerStyle, S } from "./Shimmer";

const AdminStatElement = () => (
  <div className="bg-white rounded-[12px] shadow-sm border border-[#0000001A] p-5 flex flex-col gap-3">
    <div className="flex items-center gap-3">
      <S className="w-[40px] h-[40px] rounded-[10px]" />
      <S className="h-[14px] w-[55%]" />
    </div>
    <S className="h-[32px] w-[50%] mt-1" />
    <S className="h-[12px] w-[70%]" />
  </div>
);

const AdminStatSkeleton = ({ count = 1, noWrapper = false, gridClass = "" }) => {
  const items = Array.from({ length: count });

  if (noWrapper) {
    return (
      <>
        <ShimmerStyle />
        {items.map((_, i) => <AdminStatElement key={i} />)}
      </>
    );
  }

  return (
    <>
      <ShimmerStyle />
      <div className={gridClass || "flex flex-col gap-4"}>
        {items.map((_, i) => <AdminStatElement key={i} />)}
      </div>
    </>
  );
};

export default AdminStatSkeleton;
