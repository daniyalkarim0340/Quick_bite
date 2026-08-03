import { useState } from "react";
import icon from "../../../assets/Cartassets/menu/icon.png";
import { FaChevronDown } from "react-icons/fa";

export const MENU_ITEMS = [
  { label: "Burger",      available: true  },
  { label: "Fries",       available: true  },
  { label: "Colddrinks",  available: true  },
  { label: "pizza",       available: true  },
  { label: "Garlic Bread",available: false },
  { label: "Calzones",    available: false },
  { label: "Kebabs",      available: false },
  { label: "Salads",      available: false },
  { label: "Happy Meal",  available: false },
  { label: "Desserts",    available: false },
  { label: "Hot Drinks",  available: false },
  { label: "Sauces",      available: false },
  { label: "Orbit",       available: false },
];

const MenuSidebar = ({ selectedCategory, onCategorySelect }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (item) => {
    onCategorySelect(item.label);
    setIsOpen(false);
  };

  const renderItem = (item) => (
    <div
      key={item.label}
      onClick={() => handleSelect(item)}
      className={`px-4 py-2 lg:py-3 text-[22px] font-poppins font-bold cursor-pointer transition-all duration-200 flex items-center justify-between
        ${selectedCategory === item.label ? "bg-[#1F2937] text-white" : "text-[#1F2937] hover:bg-[#1F2937] hover:text-white"}`}
    >
      {item.label}
    </div>
  );

  return (
    <>
      {/* MOBILE DROPDOWN */}
      <div className="lg:hidden w-full px-4 mb-6 relative">
        <div
          onClick={() => setIsOpen(!isOpen)}
          className="w-full h-[78px] border border-gray-300 rounded-[12px] bg-white flex items-center justify-between px-6 cursor-pointer shadow-sm"
        >
          <div className="flex items-center gap-4">
            <img src={icon} alt="menu" className="w-[35px] h-[35px]" />
            <h2 className="font-poppins font-bold text-[24px] text-[#1F2937]">Menu</h2>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-poppins text-gray-500 text-[16px]">{selectedCategory}</span>
            <FaChevronDown className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
          </div>
        </div>

        {isOpen && (
          <div className="absolute left-4 right-4 mt-2 bg-white border border-gray-200 rounded-[12px] shadow-xl z-50 max-h-[400px] overflow-y-auto">
            {MENU_ITEMS.map((item) => (
              <div
                key={item.label}
                onClick={() => handleSelect(item)}
                className={`px-6 py-4 font-poppins text-[18px] border-b border-gray-50 last:border-none cursor-pointer transition-colors
                  ${selectedCategory === item.label ? "bg-gray-100 font-bold" : "font-medium hover:bg-[#E63946] hover:text-white"}`}
              >
                {item.label}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* DESKTOP SIDEBAR */}
      <div className="hidden lg:flex w-[367px] min-h-[1070px] lg:max-h-[1078px] border border-[#0000001A] rounded-[12px] flex-col bg-[#FAFAFA]">
        <div className="flex ml-2 mt-11 items-center gap-4 mb-8">
          <img src={icon} alt="menu" className="w-[55px] h-[55px]" />
          <h2 className="font-poppins font-semibold text-[32px] leading-none text-black">Menu</h2>
        </div>
        <div className="flex flex-col gap-1 text-[#1F2937] overflow-y-auto">
          {MENU_ITEMS.map(renderItem)}
        </div>
      </div>
    </>
  );
};

export default MenuSidebar;
