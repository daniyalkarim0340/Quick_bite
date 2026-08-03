import React from "react";
import { useCurrency } from "../../hooks/USECURRENCY.JS";
import plus from "../../assets/Resturantassets/offercards/plus.png";
import { useNavigate } from "react-router-dom";
import Button from "./Button";

// uid makes every card's gradient IDs unique — fixes half-star bleed across cards
const StarRating = ({ rating = 0, uid = "x" }) => {
  return (
    <div className="flex items-center gap-[2px]">
      {[1, 2, 3, 4, 5].map((star) => {
        const fill =
          rating >= star ? "full" : rating >= star - 0.5 ? "half" : "empty";
        const gradId = `half-${uid}-${star}`;

        return (
          <svg
            key={star}
            width="13"
            height="13"
            viewBox="0 0 24 24"
            className="flex-shrink-0"
          >
            {fill === "half" && (
              <defs>
                <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="50%" stopColor="#F59E0B" />
                  <stop offset="50%" stopColor="#E5E7EB" />
                </linearGradient>
              </defs>
            )}
            <polygon
              points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
              fill={
                fill === "full"
                  ? "#F59E0B"
                  : fill === "half"
                    ? `url(#${gradId})`
                    : "#E5E7EB"
              }
            />
          </svg>
        );
      })}
    </div>
  );
};

const formatRatingCount = (count = 0) => {
  if (count >= 1000) return `${(count / 1000).toFixed(1)}k`;
  return count.toString();
};

const Resturantcard = ({
  id,
  title,
  description,
  price,
  image,
  isAvailable = true,
  rating = 0,
  ratingCount = 0,
}) => {
  const navigate = useNavigate();
  const { format } = useCurrency();
  const safeRating = Number.isFinite(Number(rating)) ? Number(rating) : 0;
  const safeRatingCount = Number.isFinite(Number(ratingCount)) ? Number(ratingCount) : 0;

  const handleClick = () => {
    if (!isAvailable) {
      alert("This product is currently not available. Please check back later.");
      return;
    }
    navigate(`/product/${id}`);
  };

  return (
    <div
      data-product-id={id}
      onClick={isAvailable ? handleClick : undefined}
      className={`
        flex
        border border-[#0000001A]
        bg-[#FAFAFA]
        rounded-[12px]
        shadow-md
        overflow-hidden
        w-full
        h-[245px]
        ${
          isAvailable
            ? "cursor-pointer hover:shadow-lg transition-shadow"
            : "opacity-50 cursor-not-allowed"
        }
      `}
    >
      {/* Left: text content */}
      <div className="flex flex-col flex-1 pl-4 pt-[22px] pb-4 gap-2 min-w-0 justify-center">
        <h3 className="font-poppins font-semibold text-[18px] leading-[22px] text-[#1F2937] line-clamp-2">
          {title}
        </h3>
        <p className="text-[12px] text-gray-500 leading-relaxed line-clamp-3">
          {description}
        </p>

        {/* ── Rating row ── */}
        {safeRatingCount > 0 ? (
          <div className="flex items-center gap-[6px] mt-1">
            {/* uid=id ensures each card gets its own gradient namespace */}
            <StarRating rating={safeRating} uid={id} />
            <span className="text-[11px] font-semibold text-[#1F2937]">
              {safeRating.toFixed(1)}
            </span>
            <span className="text-[11px] text-gray-400">
              ({formatRatingCount(safeRatingCount)} rated)
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-[6px] mt-1">
            <StarRating rating={0} uid={id} />
            <span className="text-[11px] text-gray-400">new product</span>
          </div>
        )}

        <p className="font-poppins font-bold text-[18px] text-[#1F2937] mt-[8px]">
          {format(price)}
        </p>
      </div>

      {/* Right: image block */}
      <div className="relative w-[42%] max-w-[203px] h-[199px] my-[24px] mr-4 rounded-xl bg-[#F59E0B] flex-shrink-0 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover rounded-[12px]"
        />

        {/* Out of stock overlay */}
        {!isAvailable && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-[12px]">
            <span className="text-white font-bold text-lg">Out of Stock</span>
          </div>
        )}

        {/* Add button */}
        <Button
          type="button"
          data-product-id={id}
          onClick={(e) => {
            e.stopPropagation();
            handleClick();
          }}
          className="
            absolute bottom-0 right-0
            w-[88px] h-[81px]
            sm:w-[97px] sm:h-[89px]
            bg-white
            rounded-tl-[45px] rounded-br-[12px]
            flex items-center justify-center
            cursor-pointer
          "
          ariaLabel="Add"
        >
          <img
            src={plus}
            alt="add"
            className="w-[32px] h-[32px] sm:w-[49px] sm:h-[49px]"
          />
        </Button>
      </div>
    </div>
  );
};

export default Resturantcard;
