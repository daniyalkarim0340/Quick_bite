import Button from "../Button";

const PriceButton = ({ label, price, className = "", onClick }) => {
  return (
    <Button
      className={`
        flex
        items-center
        gap-3
        px-3
        h-[58px]
        rounded-[4px]
        border
        border-gray-300
        bg-white
        font-poppins
        font-bold
        text-[14px]
        whitespace-nowrap
        hover:bg-[#1F2937]
        group
        ${className}
      `}
      onClick={onClick}
      type="button"
    >
      {/* Label */}
      <span className="text-black group-hover:text-white">{label}</span>

      {/* Price */}
      <span
        className={`
          w-[90px]
          h-[39px]
          rounded-[4px]
          bg-[#2A9D8F]
          flex
          items-center
          justify-center
          text-white
          font-poppins
          font-bold
          text-[14px]
        `}
      >
        {price}
      </span>
    </Button>
  );
};

export default PriceButton;

