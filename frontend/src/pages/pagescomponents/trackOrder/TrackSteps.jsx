import React from "react";

const STEPS = ["Pending", "Preparing", "Out for Delivery", "Delivered"];

const TrackSteps = ({ status, meta }) => {
  return (
    <>
      {/* Status badge */}
      <div className="text-center">
        <span className="px-5 py-2 rounded-full text-sm font-semibold bg-orange-100 text-orange-700">
          {meta.label}
        </span>
      </div>

      {/* Progress steps */}
      {status !== "cancelled" && (
        <div className="flex items-center justify-between mt-4">
          {STEPS.map((step, index) => (
            <div key={step} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
                    index <= meta.step
                      ? "bg-orange-500 border-orange-500 text-white"
                      : "bg-white border-gray-300 text-gray-400"
                  }`}
                >
                  {index + 1}
                </div>
                <span className="text-xs mt-1 text-gray-500 text-center w-16">
                  {step}
                </span>
              </div>
              {index < STEPS.length - 1 && (
                <div
                  className={`flex-1 h-0.5 mx-1 mb-5 transition-all ${
                    index < meta.step ? "bg-orange-500" : "bg-gray-200"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default TrackSteps;
