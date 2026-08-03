import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { OfferCountSkeleton } from "../../../Components/reactkeleton";

const MotionDiv = motion.div;

const SpecialOfferHeader = ({ loading, offerCount }) => {
  const { t } = useTranslation();

  return (
    <header className="shrink-0 px-4 sm:px-6 pt-10 sm:pt-14 md:pt-16 pb-8 border-b border-gray-100 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-8">
        <div className="flex-1">
          <MotionDiv
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 text-orange-600 font-black text-[9px] tracking-[0.2em] uppercase mb-4"
          >
            <span className="w-10 h-[2px] bg-orange-600" />
            {t("specialOffer.livePromotion")}
          </MotionDiv>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-none">
            {t("specialOffer.crafted")} <br />
            <span className="text-gray-200">{t("specialOffer.savings")}</span>
          </h1>
        </div>

        <div className="max-w-xs pb-0 md:pb-2">
          <div className="text-2xl sm:text-3xl md:text-4xl font-black mb-1">
            {loading ? <OfferCountSkeleton /> : offerCount ?? 0}
          </div>
          <p className="text-gray-500 text-xs sm:text-sm font-medium leading-relaxed">
            {t("specialOffer.curatedDeals")}
          </p>
        </div>
      </div>
    </header>
  );
};

export default SpecialOfferHeader;
