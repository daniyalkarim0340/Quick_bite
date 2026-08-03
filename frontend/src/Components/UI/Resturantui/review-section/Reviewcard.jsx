import React from "react";
import image from "../../../../assets/Resturantassets/review/1.png";

const ReviewCard = ({ review }) => {
  if (!review) return null;

  return (
    <div className="bg-white w-full max-w-124 min-h-68.5 rounded-xl p-6 flex flex-col gap-4 shadow-sm">
      
      {/* Top Row */}
      <div className="flex justify-between items-start">

        {/* Left */}
        <div className="flex gap-4">
         <img
  src={review.user?.profileImage?.public_url || review.user?.profileImage || image}
  alt={review.user?.name}
  className="w-13.5 h-13.5 rounded-full object-cover"
/>

          <div>
            <h4 className="font-poppins font-semibold text-[18px] leading-5.25 text-black">
          {review.userName || review.user?.name || "Anonymous"}
            </h4>
            {review.location ? (
              <p className="font-poppins text-[16px] leading-5.25 text-orange-500">
                {review.location}
              </p>
            ) : null}
          </div>
        </div>

        {/* Right */}
        <div className="text-right">
          <div className="text-orange-400 text-[16px] leading-5.25">
            {"★".repeat(review.rating)}
            {"☆".repeat(5 - review.rating)}
          </div>
          <p className="text-black text-[15px] leading-5.25">
            {new Date(review.reviewDate).toDateString()}
          </p>
        </div>
      </div>

      {/* Comment */}
      <p className="font-poppins text-[16px] leading-6.75 text-black">
        {review.comment}
      </p>
    </div>
  );
};

export default ReviewCard;