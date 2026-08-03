import React from "react";

const DetailHeader = ({ title, id }) => {
  return (
    <div className="mb-6">
      <h2 className="text-3xl font-bold text-stone-800 tracking-tight">
        {title}
      </h2>
      <p className="text-sm text-stone-400 mt-1">ID: {id}</p>
    </div>
  );
};

export default DetailHeader;
