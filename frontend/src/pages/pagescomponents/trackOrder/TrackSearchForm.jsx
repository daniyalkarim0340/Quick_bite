import React from "react";
import Button from "../../../Components/UI/Button";

const TrackSearchForm = ({ trackingId, setTrackingId, onTrack, loading, error }) => {
  return (
    <>
      <h2 className="text-center mb-6 text-2xl font-semibold">
        Track Order
      </h2>
      <input
        type="text"
        placeholder="Enter Tracking ID (e.g. ABC123456)"
        value={trackingId}
        onChange={(e) => setTrackingId(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onTrack()}
        className="w-full p-4 border rounded-xl mb-4 focus:ring-2 focus:ring-orange-400 outline-none"
      />
      {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
      <Button
        onClick={() => onTrack()}
        loading={loading}
        className="w-full bg-[#1F2937] text-white py-3 rounded-xl font-semibold hover:bg-orange-500 transition"
      >
        Track Order
      </Button>
    </>
  );
};

export default TrackSearchForm;

