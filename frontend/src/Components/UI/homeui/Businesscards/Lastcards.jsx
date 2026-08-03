import React from "react";
import { useTranslation } from "react-i18next";
import { BusinessCards } from "../../../../../datapakage.json";
import { Link } from "react-router-dom";
import Button from "../../../UI/Button";
import business1 from "../../../../assets/homeassets/Businesscards/business1.png";
import business2 from "../../../../assets/homeassets/Businesscards/business2.png";

const businessImages = {
  "business2.png": business2,
  "business1.png": business1,
  "/src/assets/homeassets/Businesscards/business2.png": business2,
  "/src/assets/homeassets/Businesscards/business1.png": business1,
};

const Businesscards = () => {
  const { t } = useTranslation();
  return (
    <>
      <section className="max-w-[1528px] w-full lg:h-[425px] mx-auto mt-[40px] lg:mt-[53px] flex flex-col lg:flex-row gap-[19px] px-4 xl:px-0">
        {BusinessCards.map((data, index) => {
          const type = index === 0 ? "rider" : "partner";
          return (
            <div
              key={data.id}
              className="w-full lg:max-w-[754px] h-[300px] md:h-[400px] lg:h-[425px] rounded-[12px] relative flex flex-col justify-end bg-cover bg-center overflow-hidden"
              style={{ backgroundImage: `url(${businessImages[data.image]})` }}
            >
              <div className="absolute inset-0 bg-black/30 lg:bg-transparent" />

              <div className="font-poppins text-[14px] lg:text-[18px] font-bold max-w-[200px] lg:max-w-[288px] w-full flex justify-center items-center h-[45px] lg:h-[63px] rounded-b-[12px] bg-white absolute top-0 left-[30px] lg:left-[70px] z-10">
                {t(`home.business.${type}.premium`)}
              </div>

              <div className="relative z-10 pl-[30px] lg:pl-[70px] pb-[30px] lg:pb-[39px]">
                <h3 className="font-poppins font-medium text-[14px] lg:text-[18px] text-[#E63946]">
                  {t(`home.business.${type}.subtitle`)}
                </h3>

                <p className="font-poppins font-bold text-[28px] md:text-[38px] lg:text-[44px] text-white leading-tight mb-4 lg:mb-[24px]">
                  {t(`home.business.${type}.title`)}
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  {data.buttons.map((button, btnIndex) => (
                    <Link
                      key={btnIndex}
                      to={button.route}
                      className="max-w-[160px] lg:max-w-[205px] w-full h-[45px] lg:h-[52px] bg-[#E63946] rounded-[120px] flex justify-center items-center transition-transform hover:scale-105"
                    >
                      <Button
                        text={button.text}
                        btnclass={
                          "text-[#FFFFFF] font-poppins text-[14px] lg:text-[18px] font-medium"
                        }
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
};

export default Businesscards;
