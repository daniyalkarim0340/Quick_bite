import React from "react";

const Loading = ({ label = "Loading...", size = 40 }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-6">
      <div
        className="animate-spin rounded-full border-4 border-gray-200 border-t-[#E63946]"
        style={{ width: size, height: size }}
        aria-hidden="true"
      />
      <span className="text-sm text-gray-600">{label}</span>
    </div>
  );
};

export default Loading;

