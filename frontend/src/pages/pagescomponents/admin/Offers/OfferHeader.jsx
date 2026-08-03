import { useOffers } from "../../../admin/hooks/useOffers.jsx";
import { useTranslation } from "react-i18next";
import { Tag, Plus } from "lucide-react";
import Button from "../../../../Components/UI/Button";

export const OfferHeader = () => {
  const { t } = useTranslation();
  const { openCreate } = useOffers();
  return (
    <div className="flex justify-between items-center mb-8">
      <div>
        <h1 className="text-2xl font-black text-gray-900 flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
            <Tag className="w-5 h-5 text-white" />
          </div>
          {t("admin.offers.title")}
        </h1>
        <p className="text-sm text-gray-500 font-medium mt-1">{t("admin.offers.subtitle")}</p>
      </div>
      <Button
        onClick={openCreate}
        className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-orange-100 transition-all"
      >
        <Plus size={20} /> {t("admin.offers.createOffer")}
      </Button>
    </div>
  );
};
