import Inputbtn from "./Inputbtn";
import heroimage1 from "../../../../assets/homeassets/homehero/heroimg.png";
import heroimage2 from "../../../../assets/homeassets/homehero/heroimage2.png";
import Heronotifications from "./Heronotifications";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Homehero = () => {
  const { t } = useTranslation();
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSuccess = (data) => {
    console.log("Backend success:", data);
    setMessage(
      data?.message ||
        (data?.available
          ? t("home.hero.successMessage")
          : t("home.hero.notAvailable")),
    );

    if (data?.available) {
      setTimeout(() => {
        navigate("/restaurant");
      }, 1000);
    }
  };

  const handleError = (err) => {
    console.error("Backend error:", err);
    setMessage(t("home.hero.notAvailable"));
  };

  return (
    <section className="max-w-[1528px] mx-auto px-4 2xl:px-0">
      <div className="relative w-full min-h-fit 2xl:h-[610px] mt-[30px] bg-[#FAFAFA] 2xl:bg-white border border-[#00000033] rounded-2xl overflow-hidden flex flex-col items-center text-center 2xl:block 2xl:text-left pb-10 2xl:pb-0">
        {/* Mobile Header */}
        <div className="w-full flex justify-end p-4 2xl:hidden">
          <div className="flex items-center gap-1 text-[12px] font-poppins font-medium text-[#1F2937]">
            <span>📍 {t("home.hero.location")}</span>
          </div>
        </div>

        {/* Content Area */}
        <div className="z-40 flex flex-col items-center 2xl:items-start 2xl:absolute 2xl:top-[134px] 2xl:left-[57px] px-4 2xl:px-0">
          <p className="font-poppins font-normal text-[14px] md:text-[16px] text-[#1F2937]">
            {t("home.hero.subtitle")}
          </p>

          <h1 className="font-poppins font-semibold text-[32px] sm:text-[42px] 2xl:text-[54px] leading-tight text-[#1F2937] mt-2 max-w-[550px]">
            {t("home.hero.title")} <br className="hidden 2xl:block" />
            <span className="text-[#E63946]">{t("home.hero.titleSpan")}</span>
          </h1>

          <p className="font-poppins font-normal text-[13px] text-[#1F2937] mt-6">
            {t("home.hero.postcode")}
          </p>

          <Inputbtn
            divclass="mt-4"
            onSuccess={handleSuccess}
            onError={handleError}
          />

          {message && (
            <p className="mt-2 text-sm font-medium text-[#E63946]">{message}</p>
          )}
        </div>

        {/* Decorations & Notifications */}
        <div className="hidden 2xl:block">
          <img
            src={heroimage1}
            alt="hero-main"
            className="absolute z-10 top-[73px] left-[323px] max-w-[805px] w-full h-[537px] object-contain opacity-95"
          />

          <div className="max-w-[626px] w-full h-[565px] absolute top-[45px] left-[902px] rounded-tl-[282px] rounded-br-[12px] bg-[#E63946] z-0" />

          <img
            className="max-w-[377px] w-full h-[455px] absolute top-[155px] left-[860px] rounded-tl-[12px] rounded-tr-[12px] object-cover z-20 shadow-2xl"
            src={heroimage2}
            alt="hero-side"
          />

          <div className="absolute inset-0 z-50 pointer-events-none">
            <Heronotifications
              className="absolute top-[87px] left-[1030px] pointer-events-auto shadow-2xl"
              heading={t("home.hero.notifications.received")}
              para={t("home.hero.notifications.awaiting")}
            />
            <Heronotifications
              className="absolute top-[236px] left-[1132px] pointer-events-auto shadow-2xl"
              heading={t("home.hero.notifications.accepted")}
              para={t("home.hero.notifications.delivered")}
            />
            <Heronotifications
              className="absolute top-[396px] left-[1080px] pointer-events-auto shadow-2xl"
              heading={t("home.hero.notifications.nearby")}
              para={t("home.hero.notifications.ready")}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Homehero;

