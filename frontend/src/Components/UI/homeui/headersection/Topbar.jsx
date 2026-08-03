import { MdLocationOn } from "react-icons/md";
import cartIcon from "../../../../assets/homeassets/header/1.png";
import arrow from "../../../../assets/homeassets/header/2.png";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import { useCart } from "../../../../context/CartContext";

// Same coordinates used in Mapresturant.jsx
const RESTAURANT_POSITION = [35.9098, 74.3520];

const Topbar = () => {
  const { t } = useTranslation();
  const { items, totals } = useCart();

  const totalItems = items.reduce((total, item) => total + item.qty, 0);

  const handleChangeLocation = () => {
    toast("📍 This service is currently available for one location only.", {
      duration: 3000,
      style: {
        fontFamily: "Poppins, sans-serif",
        fontSize: "14px",
      },
    });
  };

  const handleLocationClick = () => {
    const [lat, lng] = RESTAURANT_POSITION;
    window.open(`https://www.google.com/maps?q=${lat},${lng}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="max-w-[1528px] mx-auto">
      {/* Desktop/Tablet View */}
      <div className="hidden md:flex h-[70px] items-center justify-between border border-[#0000001A] rounded-b-[12px] overflow-hidden">
        <div className="flex items-center gap-2 text-sm pl-6">
          <span className="text-yellow-500">🌟</span>
          <span className="font-bold">{t("topbar.promo")}</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-700">
          <MdLocationOn className="text-black text-xl" />
          <span
            onClick={handleLocationClick}
            className="underline cursor-pointer"
          >
            {t("topbar.location")}
          </span>
          {/* ✅ now calls toast */}
          <span
            onClick={handleChangeLocation}
            className="underline ml-4 cursor-pointer text-[#E63946]"
          >
            {/* {t("topbar.changeLocation")} */}
          </span>
        </div>

        <div className="flex items-center bg-[#2A9D8F] text-white h-full">
          <Link to="/Cart" className="px-4 h-full flex items-center border-r border-[#ffffff33]">
            <img src={cartIcon} alt="cart" className="w-6 h-6" />
          </Link>
          <div className="px-4 h-full flex items-center border-r border-[#ffffff33] font-semibold">{totalItems} {t("topbar.items")}</div>
          <div className="px-4 h-full flex items-center border-r border-[#ffffff33] font-semibold">{totals.formatted.total}</div>
          <div className="w-[60px] h-full flex items-center justify-center">
            <img src={arrow} alt="arrow" className="w-8 h-8" />
          </div>
        </div>
      </div>


      {/* Mobile View */}
      <div className="flex md:hidden items-center justify-between bg-[#EEEEEE] h-[80px] border-b border-[#0000001A]">
        <Link to="/Cart" className="bg-[#2A9D8F] h-full flex items-center gap-3 px-6 text-white">
          <img src={cartIcon} alt="cart" className="w-6 h-6 invert brightness-200" />
          <span className="font-bold text-sm">{totals.formatted.total}</span>
        </Link>
      </div>
    </div>
  );
};

export default Topbar;
