import React from "react";
import Button from "../../../Components/UI/Button";

const TrackItemsList = ({
  items,
  isDelivered,
  isAuthenticated,
  reviewedItems,
  onOpenReview,
}) => {
  return (
    <div className="bg-gray-50 p-5 rounded-xl">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold">Items</h3>
        {isDelivered && isAuthenticated && (
          <span className="text-xs text-orange-500 font-medium">
            Tap ★ to review
          </span>
        )}
      </div>

      {items?.map((item, i) => {
        const pid = item.product || item.productId || item._id;
        const alreadyReviewed = reviewedItems.has(pid);

        return (
          <div
            key={i}
            className="flex items-center justify-between text-sm py-2 border-b last:border-0 gap-3"
          >
            {/* Item info */}
            <span className="flex-1 text-gray-700">
              {item.name} x {item.quantity}
              {item.size ? ` (${item.size})` : ""}
            </span>

            {/* Price */}
            <span className="text-gray-600 shrink-0">
              Rs. {item.price?.toLocaleString()}
            </span>

            {/* Review button */}
            {isDelivered && isAuthenticated &&
              (alreadyReviewed ? (
                <span className="shrink-0 flex items-center gap-1 text-xs font-semibold text-green-600">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 13l4 4L19 7"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Reviewed
                </span>
              ) : (
                <Button
                  onClick={() => onOpenReview(item)}
                  className="shrink-0 flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold transition-all hover:opacity-80 active:scale-95"
                  style={{ background: "#E63946", color: "#1F2937" }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24">
                    <polygon
                      points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
                      fill="#1F2937"
                    />
                  </svg>
                  Review
                </Button>
              ))}
          </div>
        );
      })}
    </div>
  );
};

export default TrackItemsList;

