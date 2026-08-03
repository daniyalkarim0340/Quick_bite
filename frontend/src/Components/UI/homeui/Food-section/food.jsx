import categery from "./data.json";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import img12 from "../../../../assets/homeassets/food/12.png";
import img4 from "../../../../assets/homeassets/food/4.png";
import img3 from "../../../../assets/homeassets/food/3.png";
import img16 from "../../../../assets/homeassets/food/16.png";
import img6 from "../../../../assets/homeassets/food/6.png";
import img1 from "../../../../assets/homeassets/food/1.png";

const images = {
  "12.png": img12,
  "11.png": img4,
  "9.png": img3,
  "16.png": img16,
  "6.png": img6,
  "1.png": img1,
};

const CategoryGrid = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleCategoryClick = () => {
    navigate(`/browsemenu`);
  };

  return (
    <div className="bg-white py-10 mx-auto max-w-[1528px] px-4 xl:px-0">
      <div>
        <p className="font-poppins font-bold text-[22px] md:text-[32px] text-black mb-6 capitalize px-2">
          {t("home.category.title")}
        </p>

        <div className="flex flex-wrap justify-center md:justify-start gap-3 md:gap-5 lg:gap-10 pb-6">
          {categery.categery.map((item) => (
            <div
              key={item.id}
              onClick={() => handleCategoryClick(item)}
              className="w-[calc(50%-6px)] md:w-[calc(33.33%-14px)] lg:w-55 flex flex-col overflow-hidden rounded-xl bg-[#FAFAFA] shadow-md transition-transform hover:scale-105 cursor-pointer"
            >
              <img
                src={images[item.image]}
                alt={item.title}
                className="h-32 md:h-48 w-full object-cover"
              />

              <div className="p-3 md:p-5">
                <h3 className="text-[12px] md:text-[15px] font-bold text-black uppercase font-poppins tracking-tight truncate">
                  {item.title}
                </h3>

                <p className="text-[10px] md:text-[13px] text-[#E63946] font-poppins mt-0.5 whitespace-nowrap overflow-hidden text-ellipsis">
                  {t("home.category.restaurants")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryGrid;
