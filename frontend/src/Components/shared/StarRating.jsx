import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

const StarRating = ({ rating = 0, max = 5, size = 14 }) => (
  <div className="flex items-center gap-[2px]">
    {Array.from({ length: max }, (_, i) => {
      const star = i + 1;
      const Icon =
        rating >= star
          ? FaStar
          : rating >= star - 0.5
            ? FaStarHalfAlt
            : FaRegStar;
      return <Icon key={star} size={size} className="text-orange-400" />;
    })}
  </div>
);

export default StarRating;
