import React from "react";
import { Link } from "react-router-dom";
import Card from "./Card";
import Aboutdata from "./about.json";
import { resolveAsset } from "../../../../utils/assetResolver";
import { useTranslation } from "react-i18next";

const About = () => {
  const { t } = useTranslation();
  return (
    <section className="max-w-[1527px] w-full mx-auto mt-[52px] mb-[44px] px-4 xl:px-0">
      <div className="rounded-[12px] bg-[#E5E7EB] py-8 lg:py-0 lg:h-[882px] flex flex-col items-center">
        
        {/* --- HEADER SECTION --- */}
        <div className="w-full max-w-[1251px] lg:pt-[124px] flex flex-col lg:flex-row items-center justify-between gap-6 px-4">
          <h2 className="font-poppins font-bold text-[24px] lg:text-[32px] text-black text-center lg:text-left">
            {t("home.about.title")}
          </h2>
          
          <div className="hidden lg:flex gap-4 font-poppins text-[18px] font-regular">
            {[
              { key: "faq", label: t("home.about.tabs.faq") },
              { key: "who", label: t("home.about.tabs.whoWeAre") },
              { key: "partner", label: t("home.about.tabs.partner") },
              { key: "help", label: t("home.about.tabs.help") }
            ].map((item) => (
              <Link
                key={item.key}
                to="#"
                className="px-5 py-5 border rounded-[120px] border-transparent hover:border-[#E63946] hover:font-bold transition"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* --- MAIN CONTENT BOX --- */}
        <div className="w-full max-w-[1290px] min-h-[526px] bg-white lg:mx-auto rounded-[12px] mt-8 lg:mt-[69px] flex flex-col lg:flex-row overflow-hidden">
          
          {/* FAQ Sidebar - Updated Hover Logic */}
          <div className="w-full lg:max-w-[460px] px-6 lg:px-[28px] pt-10 lg:pt-[60px] space-y-1">
            {[
              t("home.about.queries.howWorks"),
              t("home.about.queries.payment"),
              t("home.about.queries.track"),
              t("home.about.queries.discounts"),
              t("home.about.queries.area")
            ].map((query, index) => (
              <h2 
                key={index}
                className="text-[14px] lg:text-[18px] text-center font-bold px-4 py-4 text-[#1F2937] cursor-pointer transition-all duration-300 hover:bg-[#E63946] hover:text-white hover:rounded-full"
              >
                {query}
              </h2>
            ))}
          </div>

          {/* Steps Section */}
          <div className="flex-1 bg-[#1F2937] lg:bg-transparent mt-10 lg:mt-0 p-6 lg:p-0 flex flex-col items-center">
            
            {/* Cards centering for sm/md */}
            <div className="flex flex-col lg:flex-row mt-6 lg:mt-[75px] gap-10 lg:gap-2 justify-around w-full px-4 items-center lg:items-start">
              {["place", "track", "get"].map((key, index) => (
                <div key={key} className="w-full flex flex-col items-center text-center lg:text-left lg:items-start">
                  <Card
                    text={t(`home.about.steps.${key}.title`)}
                    para={t(`home.about.steps.${key}.para`)}
                    image={resolveAsset(Aboutdata.Aboutdata[index].image)}
                  />
                </div>
              ))}
            </div>

            <div className="max-w-[625px] text-center mx-auto mt-10 mb-10 lg:mt-[33px] px-4">
              <p className="font-poppins font-light text-[14px] lg:text-[16px] text-white lg:text-[#1F2937] leading-relaxed">
                {t("home.about.description")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
