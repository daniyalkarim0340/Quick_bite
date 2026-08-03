import React from "react";
import StarRating from "./StarRating";

/**
 * Single review card.
 * Handles both field shapes used across pages:
 *   - review.comment  (Detailpage)
 *   - review.description (OfferDetailPage)
 *
 * @param {object} props
 * @param {object} props.review
 */
const ReviewCard = ({ review }) => {
    const name = review.user?.name || review.userName || "Anonymous";
    const initial = name[0].toUpperCase();
    const hasAvatar = !!review.user?.profileImage?.public_url;

    const body = review.comment || review.description || null;

    const date = review.createdAt
        ? new Date(review.createdAt).toLocaleDateString(undefined, {
              day: "numeric",
              month: "short",
              year: "numeric",
          })
        : "";

    return (
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 flex flex-col gap-2">
            {/* Header row */}
            <div className="flex items-center gap-3">
                {/* Avatar */}
                <div className="w-9 h-9 rounded-full bg-orange-100 flex items-center justify-center shrink-0 overflow-hidden">
                    {hasAvatar ? (
                        <img
                            src={review.user.profileImage.public_url}
                            alt={name}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <span className="text-sm font-bold text-orange-500">{initial}</span>
                    )}
                </div>

                {/* Name + date */}
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-stone-800 truncate">{name}</p>
                    {date && <p className="text-xs text-stone-400">{date}</p>}
                </div>

                {/* Stars */}
                <StarRating rating={review.rating} size={13} />
            </div>

            {/* Verified badge */}
            {review.verifiedPurchase && (
                <span className="text-[10px] font-medium text-green-600 bg-green-50 px-1.5 py-0.5 rounded-full self-start">
                    ✓ Verified Purchase
                </span>
            )}

            {/* Optional title */}
            {review.title && (
                <p className="text-sm font-semibold text-stone-700">{review.title}</p>
            )}

            {/* Body text */}
            {body && (
                <p className="text-sm text-stone-500 leading-relaxed">{body}</p>
            )}
        </div>
    );
};

export default ReviewCard;