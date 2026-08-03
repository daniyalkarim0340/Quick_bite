import { motion } from "framer-motion";
import { Percent, ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { formatPKR } from "./helpers";

const MotionDiv = motion.div;
const MotionButton = motion.button;

const OfferProductCard = ({ product, index, onClaim }) => {
  const { t } = useTranslation();
  const isFeature = index === 0 || index % 4 === 0;

  return (
    <MotionDiv
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`relative group ${
        isFeature ? "md:col-span-8" : "md:col-span-4"
      } flex flex-col bg-gray-50 border border-gray-100 rounded-3xl overflow-hidden`}
    >
      <div className={`relative w-full ${isFeature ? "h-52 sm:h-64 md:h-[350px]" : "h-48 sm:h-56"}`}>
        <img
          src={product.image?.secure_url}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="p-5 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="text-xl md:text-2xl font-black mb-2">{product.name}</h3>
          <div className="flex items-center gap-1.5 text-green-600 font-bold text-[11px] mb-3">
            <Percent size={14} />
            {t("specialOffer.saved")} {formatPKR(product.savings)}
          </div>
          <p className="text-gray-500 text-sm line-clamp-2">{product.description}</p>
        </div>

        <div className="flex items-center justify-between pt-5 mt-5 border-t border-gray-200/50">
          <div>
            <span className="block text-gray-400 text-[10px] font-bold line-through">
              {formatPKR(product.originalPrice)}
            </span>
            <span className="text-2xl font-black text-gray-900">{formatPKR(product.finalPrice)}</span>
          </div>

          <MotionButton
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gray-900 text-white flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest"
            onClick={() => onClaim(product.offerId)}
          >
            {t("specialOffer.claimOffer")} <ArrowUpRight size={14} />
          </MotionButton>
        </div>
      </div>
    </MotionDiv>
  );
};

export default OfferProductCard;
