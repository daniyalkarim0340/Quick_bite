import categery from "./data.json";
import img12 from "../../../../assets/homeassets/food/2.png";
import img4 from "../../../../assets/homeassets/food/5.png";
import img3 from "../../../../assets/homeassets/food/7.png";
import img16 from "../../../../assets/homeassets/food/11.png";
import img8 from '../../../../assets/homeassets/food/8.png'
import img9 from "../../../../assets/homeassets/food/9.png";

const images = {
  "2.png": img12,
  "5.png": img4,
  "7.png": img3,
  "11.png": img16,
  "8.png": img8,
  "9.png": img9,
};

const PopularRestaurants = ({ text }) => {
  return (
    <div className="bg-white py-10 max-w-[1528px] mx-auto px-4 xl:px-0">
      <div className="">
        <h2 className="text-[22px] md:text-[32px] font-bold text-black mb-8 font-poppins px-2">
          {text}
        </h2>

        {/* Logic:
            - flex-nowrap + overflow-x-auto: Enables horizontal scrolling for SM and MD.
            - lg:grid + lg:grid-cols-6: Switches to a 6-column grid for desktop.
            - lg:overflow-visible: Removes scroll behavior on desktop.
        */}
        <div className="flex flex-nowrap lg:grid lg:grid-cols-6 gap-4 md:gap-10 overflow-x-auto lg:overflow-visible no-scrollbar snap-x snap-mandatory pb-4">
          {categery.restaurants.map((item) => (
            <a
              key={item.id}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block no-underline focus:outline-none no-scrollbar snap-center shrink-0"
            >
              <div className="min-w-[180px] md:min-w-[220px] lg:min-w-0 flex flex-col overflow-hidden rounded-2xl bg-[#E63946] shadow-md transition-transform hover:scale-105 cursor-pointer">
                {/* Logo Area */}
                <div className="h-32 md:h-44 w-full bg-white flex items-center justify-center p-4">
                  <img
                    src={images[item.image]}
                    alt={item.name}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                {/* Bottom Label (Orange part) */}
                <div className="p-3 md:p-4 text-center">
                  <h3 className="text-[14px] md:text-[16px] font-bold text-white font-poppins truncate whitespace-nowrap">
                    {item.name}
                  </h3>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PopularRestaurants;

