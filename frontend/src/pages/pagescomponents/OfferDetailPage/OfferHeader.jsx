import React from "react";

const OfferHeader = ({ title }) => {
  return (
    <div className="mb-6">
      <h2 className="text-3xl font-bold text-stone-800 tracking-tight">
        {title}
      </h2>
    </div>
  );
};

export default OfferHeader;
