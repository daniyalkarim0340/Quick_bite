import React from "react";
import { useTranslation } from "react-i18next";
import Button from "../../Button";

const Foodnav = ({ selectedCategory, onCategorySelect }) => {
  const { t } = useTranslation();
  const items = [
    { id: "Offers", key: "offers" },
    { id: "Burgers", key: "burgers" },
    { id: "Fries", key: "fries" },
    { id: "Snacks", key: "snacks" },
    { id: "Salad", key: "salad" },
    { id: "Cold Drinks", key: "coldDrinks" },
    { id: "Happy Meal®", key: "happyMeal" },
    { id: "Desserts", key: "desserts" },
    { id: "Hot Drinks", key: "hotDrinks" },
    { id: "Sauces", key: "sauces" },
    { id: "Orbit®", key: "orbit" },
  ];

  return (
    <nav className="w-full mb-12 mt-4 bg-gray-200 py-6">
      <div
        className="
          max-w-[1440px] mx-auto
          /* Ensure it is always a row, never a column */
          flex flex-row items-center
          
          /* Mobile/Tablet: Scroll enabled */
          overflow-x-auto
          
          /* Large Screens: NO scroll, NO wrapping, Just center */
          lg:overflow-visible lg:justify-center
          
          /* This is the key: prevents items from breaking into new lines */
          whitespace-nowrap
          
          scrollbar-hide
          scroll-smooth
          px-4 gap-1 md:gap-2
        "
        style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
      >
        {items.map((item) => (
          <Button
            key={item.id}
            type="button"
            onClick={() => onCategorySelect(item.id)}
            className={`
              inline-block
              flex-shrink-0
              /* Adjust padding to make sure they fit */
              px-3 md:px-5 lg:px-6 py-2
              rounded-full
              font-poppins font-bold
              text-[#1F2937] text-[16px] md:text-[19px] lg:text-[21px]
              transition-all duration-300
              hover:bg-black hover:text-white
              lg:bg-transparent
              ${selectedCategory === item.id ? 'bg-black text-white' : ''}
            `}
          >
            {t(`home.restaurant.categories.${item.key}`)}
          </Button>
        ))}
      </div>
    </nav>
  );
};

export default Foodnav;
