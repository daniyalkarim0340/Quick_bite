import React from "react";
import { ShimmerStyle, S } from "./Shimmer";

const OfferCountSkeleton = () => (
  <>
    <ShimmerStyle />
    <S className="h-9 w-12 rounded-md inline-block" />
  </>
);

export default OfferCountSkeleton;
