import React, { useState } from "react";
import { MaincardsData } from "../../../../../datapakage.json";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { resolveAsset } from "../../../../utils/assetResolver";
import Button from "../../Button";

const Maincards = () => {
  const { t } = useTranslation();
  // State to track the active category
  const [selectedCategory, setSelectedCategory] = useState("pizza");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const categories = [
    { id: "vegan", label: t("home.deals.categories.vegan") },
    { id: "sushi", label: t("home.deals.categories.sushi") },
    { id: "pizza", label: t("home.deals.categories.pizza") },
    { id: "others", label: t("home.deals.categories.others") }
  ];

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setIsDropdownOpen(false); // Close dropdown after selection
  };

  return (
    <section className="max-w-[1528px] w-full mt-[40px] md:mt-[53px] mx-auto px-4 xl:px-0">
      
      {/* --- HEADER SECTION --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 md:mb-8">
        <h2 className="text-[22px] md:text-[32px] font-bold text-black leading-tight">
          {t("home.deals.title")} <span className="hidden md:inline">{t("home.deals.subtitle")}</span>
          <span className="md:hidden">{t("home.deals.mobileTitle")}</span>
        </h2>

        {/* Categories: Desktop List vs Mobile Pill */}
        <div className="w-full md:w-auto relative">
          {/* Desktop Navigation (Visible above LG) */}
          <ul className="hidden lg:flex items-center gap-2 list-none">
            {categories.map((cat) => (
              <Button
                key={cat.id}
                type="button"
                onClick={() => handleCategorySelect(cat.id)}
                className={`font-poppins font-normal text-[16px] px-6 py-2 rounded-full border transition-all ${
                  selectedCategory === cat.id 
                  ? "border-[#E63946] text-[#E63946] bg-[#E63946]/10" 
                  : "border-transparent hover:border-[#E63946] hover:text-[#E63946]"
                }`}
              >
                {cat.label}
              </Button>
            ))}
          </ul>

          {/* Mobile Dropdown Pill */}
          <div className="lg:hidden relative">
            <div 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center justify-between border border-[#1F2937] rounded-full px-5 py-2.5 w-fit min-w-[200px] cursor-pointer bg-white"
            >
              <span className="text-[14px] font-semibold text-[#1F2937]">
                {categories.find(c => c.id === selectedCategory)?.label}
              </span>
              <svg 
                width="12" 
                height="8" 
                viewBox="0 0 12 8" 
                fill="none" 
                className={`ml-3 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
              >
                <path d="M1 1.5L6 6.5L11 1.5" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>

            {/* Dropdown Menu Items */}
            {isDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-200 rounded-2xl shadow-xl z-[60] overflow-hidden">
                {categories.map((cat) => (
                  <div
                    key={cat.id}
                    onClick={() => handleCategorySelect(cat.id)}
                    className={`px-5 py-3 text-sm font-medium cursor-pointer hover:bg-gray-50 transition-colors ${
                      selectedCategory === cat.id ? "text-[#E63946] bg-orange-50" : "text-gray-700"
                    }`}
                  >
                    {cat.label}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* --- SLIDER / GRID SECTION --- */}
      <div className="flex flex-nowrap overflow-x-auto md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 pb-6 no-scrollbar snap-x snap-mandatory">
        {MaincardsData.map((data) => (
          <Link
            key={data.id}
            to="/special-offer"
            className="relative flex-shrink-0 w-[85vw] sm:w-[350px] md:w-full h-[220px] md:h-[325px] rounded-[12px] overflow-hidden snap-center group cursor-pointer"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
              style={{ backgroundImage: `url(${resolveAsset(data.image)})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

            <div className="absolute top-0 right-4 md:right-[30px] bg-[#1F2937] text-white w-[60px] md:w-[86px] h-[50px] md:h-[66px] rounded-b-[12px] flex flex-col justify-center items-center z-20">
              <span className="text-[14px] md:text-[15px] font-medium opacity-80"></span>
              <h2 className="font-bold text-[16px] md:text-[20px] leading-none">{data.discount}</h2>
            </div>

            <div className="absolute bottom-4 left-4 md:bottom-8 md:left-10 z-20">
              <p className="font-poppins font-medium text-[14px] md:text-[18px] text-[#E63946] mb-1">
                {data.heading}
              </p>
              <h3 className="font-poppins text-[18px] md:text-[24px] font-bold text-white">
                {data.mainheading}
              </h3>
            </div>
          </Link>
        ))}
      </div>


    </section>
  );
};

export default Maincards;
