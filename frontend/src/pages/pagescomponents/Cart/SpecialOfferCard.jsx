import plus from "../../../assets/Resturantassets/offercards/plus.png";
import image from "../../../assets/Resturantassets/offercards/one.png";

const SpecialOfferCard = () => (
  <section
    className="w-full min-w-0 sm:min-w-91.75 min-h-81.25 mt-10.25 rounded-xl relative mx-auto lg:mx-0"
    style={{
      backgroundImage: `url(${image})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
  >
    <div className="absolute top-0 left-5.5 bg-[#1F2937] flex justify-center items-center min-w-17.5 min-h-13 rounded-bl-xl rounded-br-xl">
      <span className="text-white font-bold text-[18px] font-poppins">
        -20%
      </span>
    </div>
    <div className="absolute bottom-4 left-4">
      <p className="text-[#E63946] font-poppins font-medium text-[18px]">
        Special Offer
      </p>
      <h2 className="text-white font-poppins font-bold text-[24px] leading-tight">
        First Order Discount
      </h2>
    </div>
    <div className="absolute bottom-0 right-0 w-17.75 h-22.25 bg-white rounded-tl-[45px] rounded-br-xl flex items-center justify-center">
      <img src={plus} alt="add" className="w-12.25 h-12.25" />
    </div>
  </section>
);

export default SpecialOfferCard;

