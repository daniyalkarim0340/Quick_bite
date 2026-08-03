import { useOffers } from "../../../admin/hooks/useOffers.jsx";
import { useTranslation } from "react-i18next";
import { Tag } from "lucide-react";
import { OfferRow } from "./OfferRow";
import { AdminRowSkeleton } from "../../../../Components/reactkeleton";

export const OfferTable = () => {
  const { t } = useTranslation();
  const { offers, loading } = useOffers();

  return (
    <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-gray-50/50 border-b border-gray-100">
          <tr>
            {[t("admin.offers.offer"), t("admin.offers.discount"), t("admin.offers.duration"), t("admin.offers.status"), t("admin.offers.items"), t("admin.offers.actions")].map((h) => (
              <th
                key={h}
                className={`p-5 text-[11px] font-black uppercase text-gray-400 ${h === t("admin.offers.actions") ? "text-right" : ""}`}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {loading ? (
            <AdminRowSkeleton cols={6} count={5} />
          ) : offers.length === 0 ? (
            <tr>
              <td colSpan="6" className="py-20 text-center text-gray-400">
                <Tag className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p className="text-sm">{t("admin.offers.noOffers")}</p>
              </td>
            </tr>
          ) : (
            offers.map((offer) => <OfferRow key={offer.offerId} offer={offer} />)
          )}
        </tbody>
      </table>
    </div>
  );
};
