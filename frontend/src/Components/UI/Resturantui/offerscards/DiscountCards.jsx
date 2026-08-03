import offercards from "./offer.json";
import plus from "../../../../assets/Resturantassets/offercards/plus.png";
import one from "../../../../assets/Resturantassets/offercards/one.png";
import two from "../../../../assets/Resturantassets/offercards/two.png";
import three from "../../../../assets/Resturantassets/offercards/three.png";
import { Link } from "react-router-dom";

const cardImages = {
  "one.png": one,
  "two.png": two,
  "three.png": three,
};

const DiscountCards = () => {
  return (
    <section className="mt-[103px] mx-auto  max-w-[1528px] min-h-[325px]">
      <div
        className="
        grid
        grid-cols-1
        sm:grid-cols-2
        xl:grid-cols-3
        gap-6
      "
      >
        {offercards.offercards.map((card) => (
          <div
            key={card.id}
            className="
              relative
              w-full
              h-[220px]
              sm:h-[260px]
              lg:h-[325px]
              rounded-[12px]
              overflow-hidden
              bg-cover
              bg-center
            "
            style={{ backgroundImage: `url(${cardImages[card.image]})` }}
          >
            {/* Discount badge */}
            <div
              className="
                absolute
                top-0
                right-4
                bg-[#1F2937]
                flex
                justify-center
                items-center
                min-w-[70px]
                min-h-[52px]
                sm:min-w-[88px]
                sm:min-h-[66px]
                rounded-br-[8px]
                rounded-bl-[12px]
              "
            >
              <span className="text-white font-bold text-[14px] sm:text-[18px] font-poppins">
                {card.discount}
              </span>
            </div>

            {/* Bottom content */}
            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6">
              <p className="text-[#E63946] font-poppins font-medium text-[14px] sm:text-[18px]">
                {card.restaurant}
              </p>
              <h2 className="text-white font-poppins font-bold text-[20px] sm:text-[28px] lg:text-[32px] leading-tight">
                {card.title}
              </h2>
            </div>

            {/* Plus button */}
            <div
              className="
                absolute
                bottom-0
                right-0
                w-[70px]
                h-[65px]
                sm:w-[97px]
                sm:h-[89px]
                bg-white
                rounded-tl-[45px]
                rounded-br-[12px]
                flex
                items-center
                justify-center
              "
            >
              <Link to="/special-offer">
                <img
                  src={plus}
                  alt="add"
                  className="w-[32px] h-[32px] sm:w-[49px] sm:h-[49px]"
                />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DiscountCards;
