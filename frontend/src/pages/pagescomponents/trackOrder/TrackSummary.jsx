import React from "react";

const formatPaymentMethod = (method) => {
  switch (method) {
    case "cash_on_delivery":
      return "Cash on Delivery";
    case "card":
      return "Card";
    case "online":
      return "Online";
    default:
      return method ? String(method) : "—";
  }
};

const TrackSummary = ({ trackingId, totalAmount, paymentMethod, isPaid }) => {
  return (
    <div className="bg-gray-50 p-5 rounded-xl text-sm space-y-2">
      <p>
        <b>Tracking ID:</b> {trackingId}
      </p>
      <p>
        <b>Total:</b> Rs. {totalAmount?.toLocaleString()}
      </p>
      <p>
        <b>Payment:</b> {formatPaymentMethod(paymentMethod)}
      </p>
      <p>
        <b>Payment Status:</b>{" "}
        <span
          className={
            isPaid
              ? "text-green-600 font-semibold"
              : "text-red-500 font-semibold"
          }
        >
          {isPaid ? "Paid" : "Unpaid"}
        </span>
      </p>
    </div>
  );
};

export default TrackSummary;
