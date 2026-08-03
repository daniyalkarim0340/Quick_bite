import { useOffers } from "../../../admin/hooks/useOffers.jsx";
import { useTranslation } from "react-i18next";
import { Percent, Calendar, Clock, Package, Layers, Zap, Power } from "lucide-react";
import Button from "../../../../Components/UI/Button";
import OverflowMenu from "../../../../Components/UI/admin/OverflowMenu";

const formatDate = (iso) =>
  iso
    ? new Date(iso).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "N/A";

const statusStyle = (s) => {
  const styles = { active: "bg-green-100 text-green-700", upcoming: "bg-blue-100 text-blue-700" };
  return styles[s] || "bg-gray-100 text-gray-600";
};

export const OfferRow = ({ offer }) => {
  const { t } = useTranslation();
  const { 
    openEdit, 
    setConfirmDelete, 
    setConfirmActive, 
    submitting 
  } = useOffers();

  const actions = [
    {
      label: t("admin.shared.edit") || "Edit",
      onClick: () => openEdit(offer),
      color: "text-blue-500",
    },
    {
      label: offer.isActive
        ? t("admin.offers.deactivate") || "Deactivate"
        : t("admin.offers.activate") || "Activate",
      onClick: () => setConfirmActive(offer),
      disabled: submitting,
      color: offer.isActive ? "text-orange-500" : "text-green-600",
    },
    {
      label: t("admin.shared.delete") || "Delete",
      onClick: () => setConfirmDelete(offer.offerId),
      disabled: submitting,
      danger: true,
      separator: true,
    },
  ];

  return (
    <tr className="hover:bg-orange-50/20 transition-all">
      <td className="p-5">
        <p className="font-bold text-sm text-gray-900">{offer.title}</p>
        <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">{offer.description || t("admin.offers.noDescription")}</p>
      </td>
      <td className="p-5">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${offer.discountType === "percentage" ? "bg-orange-100" : "bg-blue-100"}`}>
            {offer.discountType === "percentage" ? (
              <Percent className="w-4 h-4 text-orange-600" />
            ) : (
              <span className="text-xs font-bold text-blue-600">{t("admin.offers.currency")}</span>
            )}
          </div>
          <span className="font-bold text-sm">
            {offer.discountType === "percentage" ? `${offer.discountValue}%` : `${t("admin.offers.currency")} ${offer.discountValue}`}
          </span>
        </div>
      </td>
      <td className="p-5">
        <div className="text-xs text-gray-600 space-y-1">
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>{formatDate(offer.validFrom)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{formatDate(offer.validUntil)}</span>
          </div>
        </div>
      </td>
      <td className="p-5">
        <div className="flex items-center gap-2">
          <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase ${statusStyle(offer.status)}`}>
            {offer.status}
          </span>
        </div>
      </td>
      <td className="p-5">
        <div className="flex items-center gap-3 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <Package className="w-3.5 h-3.5" />
            <span className="font-bold">{offer.totalProducts || 0}</span>
          </div>
          <div className="flex items-center gap-1">
            <Layers className="w-3.5 h-3.5" />
            <span className="font-bold">{offer.categories?.length || 0}</span>
          </div>
        </div>
      </td>
      <td className="p-5 text-right">
        <OverflowMenu actions={actions} align="right" />
      </td>
    </tr>
  );
};
