import { ShoppingBag } from "lucide-react";
import { useTranslation } from "react-i18next";

const SpecialOfferFooter = () => {
  const { t } = useTranslation();

  return (
    <footer className="shrink-0 w-full border-t border-gray-100 bg-white py-12 mt-auto">
      <div className="max-w-6xl mx-auto px-4 flex flex-col items-center text-center">
        <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-4">
          <ShoppingBag size={20} className="text-gray-400" />
        </div>
        <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gray-900">
          {t("specialOffer.secureCheckout")}
        </h2>
      </div>
    </footer>
  );
};

export default SpecialOfferFooter;
