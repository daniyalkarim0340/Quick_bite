import CardButtonsGroup from "./Groupbutton";
import { useCart } from "../../../context/CartContext";
import { resolveAsset } from "../../../utils/assetResolver";

const FoodCard = ({
  id,
  title,
  spicyLevel,
  description,
  image,
  options,
  spicyImages = [
    "/src/assets/Cartassets/foodcards/chilli.png",
    "/src/assets/Cartassets/foodcards/chilli.png",
    "/src/assets/Cartassets/foodcards/chilli.png",
    "/src/assets/Cartassets/foodcards/chilli.png",
    "/src/assets/Cartassets/foodcards/chilli.png",
  ],
}) => {
  const { addItem } = useCart();
  const safeSpicyImages = spicyImages.length
    ? spicyImages
    : ["/src/assets/Cartassets/foodcards/chilli.png"];
  const resolvedSpicyImages = safeSpicyImages.map(resolveAsset);

  const handleSelect = (option) => {
    addItem({
      productId: option.productId || id,
      title,
      optionLabel: option.label,
      price: option.amount ?? option.price,
      image,
      stock: option.stock,
    });
  };

  return (
    <div
      className="
        w-full
        max-w-[754px]
        bg-white
        rounded-[12px]
        shadow-[5px_5px_34px_0px_#00000040]
        px-4
        sm:px-[27px]
        py-6
        flex
        flex-col
        lg:flex-row
        min-h-[403px]
        mb-[32px]
      "
    >
      {/* Left Content */}
      <div className="flex-1">
        <h2 className="font-poppins mt-[28px] font-semibold text-[20px] sm:text-[24px] text-black">
          {title}
        </h2>

        {/* Chilli Icons */}
        <div className="flex items-center gap-1 mt-2">
          {Array.from({ length: spicyLevel }).map((_, i) => (
            <img
              key={i}
              src={resolvedSpicyImages[i % resolvedSpicyImages.length]}
              alt={`spicy level ${i + 1}`}
              className="w-[20px] h-[20px] -rotate-[22deg]"
            />
          ))}
        </div>

        {/* Description */}
        <p
          className="
            font-poppins
            font-normal
            text-[12px]
            sm:text-[14px]
            leading-[22px]
            sm:leading-[25px]
            text-black
            mt-[27px]
            mb-[36px]
            max-w-[315px]
          "
        >
          {description}
        </p>

        {/* Buttons */}
        <CardButtonsGroup options={options} onSelect={handleSelect} />
      </div>

      {/* Right Image */}
      <div
        className="
          flex
          justify-center
          items-center
          mt-6
          mb-[20px]
          lg:mt-0
          lg:-ml-[500px]
          lg:mb-[130px]
          shrink-0
        "
      >
        <img
          src={image}
          alt={title}
          className="
            w-[191px]
            h-[191px]
            rounded-full
            object-cover
          "
        />
      </div>
    </div>
  );
};

export default FoodCard;
