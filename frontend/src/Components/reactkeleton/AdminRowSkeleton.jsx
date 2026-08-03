import React from "react";
import { ShimmerStyle, S } from "./Shimmer";

const AdminRowElement = ({ cols = 6 }) => {
  const widths = [
    "w-[32px] rounded-full",
    "w-[140px]",
    "w-[100px]",
    "w-[80px]",
    "w-[60px]",
    "w-[90px] rounded-full",
    "w-[120px]",
    "w-[70px]",
  ];

  return (
    <tr className="border-b border-[#0000001A]">
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} className="p-5">
          <S className={`h-[14px] ${widths[i % widths.length]}`} />
        </td>
      ))}
    </tr>
  );
};

const AdminRowSkeleton = ({ count = 1, cols = 6 }) => {
  const items = Array.from({ length: count });

  return (
    <>
      <ShimmerStyle />
      {items.map((_, i) => (
        <AdminRowElement key={i} cols={cols} />
      ))}
    </>
  );
};

export default AdminRowSkeleton;
