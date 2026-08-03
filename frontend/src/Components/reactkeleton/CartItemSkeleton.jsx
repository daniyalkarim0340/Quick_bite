import React from "react";
import { ShimmerStyle, S } from "./Shimmer";

const CartItemElement = () => (
  <div className="flex items-center gap-4 py-4 border-b border-[#0000001A]">
    <S className="w-[72px] h-[72px] rounded-[10px] flex-shrink-0" />
    <div className="flex flex-col flex-1 gap-2 min-w-0">
      <S className="h-[16px] w-[60%]" />
      <S className="h-[12px] w-[40%]" />
      <S className="h-[12px] w-[30%]" />
    </div>
    <div className="flex flex-col items-end gap-2 flex-shrink-0">
      <S className="h-[16px] w-[60px]" />
      <S className="h-[32px] w-[90px] rounded-full" />
    </div>
  </div>
);

const CartItemSkeleton = ({ count = 1, noWrapper = false, gridClass = "" }) => {
  const items = Array.from({ length: count });

  if (noWrapper) {
    return (
      <>
        <ShimmerStyle />
        {items.map((_, i) => <CartItemElement key={i} />)}
      </>
    );
  }

  return (
    <>
      <ShimmerStyle />
      <div className={gridClass || "flex flex-col gap-4"}>
        {items.map((_, i) => <CartItemElement key={i} />)}
      </div>
    </>
  );
};

export default CartItemSkeleton;
