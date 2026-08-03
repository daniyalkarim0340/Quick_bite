import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export const ShimmerStyle = () => null;

export const S = ({ className = "" }) => (
  <div className={`relative overflow-hidden rounded-md ${className}`}>
    <Skeleton 
      className="absolute inset-0 w-full h-full" 
      containerClassName="absolute inset-0 w-full h-full block"
      baseColor="#FAFAFA"
      highlightColor="#E5E7EB"
    />
  </div>
);

