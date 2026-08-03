import logo from "../../../../assets/homeassets/homehero/LOGO_1.png";
import { useTranslation } from "react-i18next";

const Heronotifications = ({ heading, para, className }) => {
  const { t } = useTranslation();
  return (
    <div className={`z-10 flex items-center w-full max-w-[378px] h-[90px] bg-white rounded-[15px] shadow-xl px-4 ${className}`}>
      <div className="flex flex-col justify-center">
        <img className="w-[58px] h-[15px] mb-1 object-contain" src={logo} alt="logo" />
        <h3 className="font-poppins font-semibold text-[12px] text-black leading-tight">
          {heading}
        </h3>
        <p className="font-poppins text-[11px] font-normal text-[#000000CC] mt-1">
          {para}
        </p>
      </div>
      <h2 className="absolute right-4 top-4 font-light font-poppins text-[14px] text-[#000000CC]">{t("home.hero.notifications.now")}</h2>
    </div>
  );
};

export default Heronotifications;