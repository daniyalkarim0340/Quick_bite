import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Trash2, ShoppingCart, ArrowRight, Bike, Store, X, Plus, Minus,
} from "lucide-react";
import { useCart } from "../../../context/CartContext";
import { useAuth } from "../../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import DeliveryAlert from "./Deliveryalert";
import Button from "../Button";

const MyBasket = ({ forceVisible = false, className = "", onRequestClose = null }) => {
  const { t } = useTranslation();
  const { items, removeItem, updateQty, totals, formatPrice } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [showDeliveryAlert, setShowDeliveryAlert] = useState(false);
  const MIN_DELIVERY = 23;
  const isEmpty = items.length === 0;
  const effectiveShowDeliveryAlert = showDeliveryAlert && isEmpty;

  const handleCheckout = () => {
    if (isEmpty) { setShowDeliveryAlert(true); return; }
    setShowDeliveryAlert(false);
    if (!isAuthenticated) { navigate("/login"); return; }
    const invalidItem = items.find((item) => !item.productId);
    if (invalidItem) { toast.error(t("cart.myBasket.missingProductId")); return; }
    navigate("/checkout");
  };

  const visibilityClasses = forceVisible ? "flex" : "hidden lg:flex";
  const sizeClasses       = forceVisible ? "w-full min-h-full" : "w-91.75 min-h-250";

  return (
    <div className={`${visibilityClasses} ${sizeClasses} ${className} bg-white shadow-lg overflow-hidden flex flex-col font-['Poppins']`}>

      {/* Header */}
      <div className="relative bg-[#2A9D8F] flex items-center justify-center gap-4 h-29.25">
        <ShoppingCart className="text-white" size={48} strokeWidth={2.5} />
        <h1 className="text-white text-[32px] font-semibold">{t("cart.myBasket.title")}</h1>
        {onRequestClose && (
          <Button type="button" onClick={onRequestClose} className="absolute right-5 text-white lg:hidden" ariaLabel={t("admin.shared.close") || "Close"}>
            <X size={28} />
          </Button>
        )}
      </div>

      {/* Items */}
      <div className="grow overflow-y-auto">
        {isEmpty ? (
          <div className="p-6 text-center text-gray-500">{t("cart.myBasket.empty")}</div>
        ) : (
          items.map((item) => {
            const itemSubtotal   = item.price * item.qty;
            const hasBulk        = item.qty >= 3;
            const bulkDiscount   = hasBulk ? itemSubtotal * 0.05 : 0;
            const finalTotal     = itemSubtotal - bulkDiscount;
            const hasOffer       = item.offerDiscount > 0;
            const isSpecialOffer = Boolean(item.offerId);
            const isMaxStock     = item.stock && item.qty >= item.stock;
            const disablePlus    = isSpecialOffer || isMaxStock;

            return (
              <div key={item.id} className="flex items-start p-4 border-b border-[#00000033] relative">
                {/* Qty controls */}
                <div className="flex flex-col items-center gap-1 shrink-0 mt-2">
                  <Button
                    onClick={() => updateQty(item.id, item.qty + 1)}
                    disabled={disablePlus}
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                      disablePlus ? "bg-gray-200 text-gray-400 cursor-not-allowed" : "bg-[#2A9D8F] text-white hover:bg-[#1F7C6F]"
                    }`}
                  >
                    <Plus size={16} />
                  </Button>
                  <div className="bg-[#E63946] text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-[20px]">
                    {item.qty}
                  </div>
                  <Button
                    onClick={() => updateQty(item.id, item.qty - 1)}
                    disabled={item.qty <= 1}
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                      item.qty <= 1 ? "bg-gray-200 text-gray-400 cursor-not-allowed" : "bg-[#E63946] text-white hover:bg-[#D62839]"
                    }`}
                  >
                    <Minus size={16} />
                  </Button>
                  {isSpecialOffer && <span className="text-[10px] text-gray-500 text-center">Max 1</span>}
                  {!isSpecialOffer && isMaxStock && (
                    <span className="text-[10px] text-red-500 text-center">Max</span>
                  )}
                </div>

                {/* Details */}
                <div className="ml-4 grow">
                  <div className="flex items-center gap-2 flex-wrap">
                    {hasOffer && (
                      <span className="bg-orange-500 text-white text-[11px] px-2 py-0.5 rounded-full">
                        Offer
                      </span>
                    )}
                    {hasBulk && (
                      <span className="bg-green-600 text-white text-[12px] px-2 py-0.5 rounded-full">
                        5% bulk
                      </span>
                    )}
                    <span className="text-[#2A9D8F] font-semibold text-[20px]">
                      {formatPrice(finalTotal)}
                    </span>
                    {hasOffer && item.originalPrice && (
                      <span className="text-gray-400 line-through text-[14px]">
                        {formatPrice(item.originalPrice * item.qty)}
                      </span>
                    )}
                  </div>

                  <h3 className="text-[#1F2937] font-semibold text-[16px]">{item.title}</h3>
                  <p className="text-gray-600 text-[15px]">{item.optionLabel}</p>

                  {hasOffer && (
                    <p className="text-orange-500 text-[13px]">
                      Offer discount: {formatPrice(item.offerDiscount)} per item
                    </p>
                  )}
                  {hasBulk && (
                    <p className="text-green-600 text-[13px]">5% bulk discount applied!</p>
                  )}
                </div>

                <Button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500 mt-4" ariaLabel={t("cart.myBasket.remove") || "Remove"}>
                  <Trash2 size={24} />
                </Button>
              </div>
            );
          })
        )}
      </div>

      {/* Summary */}
      <div className="px-6 py-6 space-y-4">
        <SummaryRow label={t("cart.myBasket.subTotal")}    value={totals.formatted.subtotal} />
        <SummaryRow label={t("cart.myBasket.deliveryFee")} value={totals.formatted.deliveryFee} />
      </div>

      {/* Total */}
      <div className="px-4 mb-4">
        <div className="bg-[#E63946] rounded-xl flex justify-between items-center px-6 py-4 text-white">
          <span className="text-[20px] font-semibold">{t("cart.myBasket.totalToPay")}</span>
          <span className="text-[36px] font-semibold">{totals.formatted.total}</span>
        </div>
      </div>

      {/* Delivery modes */}
      <div className="px-4 flex gap-4 mb-6 text-center">
        <DeliveryMode active icon={<Bike />}                          label={t("cart.myBasket.delivery")}   sub={t("cart.myBasket.startsAt1750")} />
        <DeliveryMode       icon={<Store className="text-gray-400" />} label={t("cart.myBasket.collection")} sub={t("cart.myBasket.startsAt1650")} />
      </div>

      {/* Checkout button */}
      <div className="px-4 pb-8">
        <Button
          onClick={handleCheckout}
          className={`w-full py-3 rounded-xl font-bold text-[20px] sm:py-4 sm:text-[24px] flex items-center justify-center gap-6 sm:gap-10 transition-all ${
            isEmpty
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-[#2A9D8F] text-white hover:bg-[#1F7C6F]"
          }`}
        >
          <ArrowRight className={`${isEmpty ? "bg-gray-400" : "bg-white text-[#2A9D8F]"} w-7 h-7 sm:w-8.75 sm:h-8.75 rounded-full p-1`} />
          {t("cart.myBasket.checkout") || "Checkout!"}
        </Button>
      </div>

      {effectiveShowDeliveryAlert && <DeliveryAlert minAmount={MIN_DELIVERY} currentSubtotal={totals.subtotal} />}
    </div>
  );
};

const SummaryRow = ({ label, value }) => (
  <div className="flex justify-between items-center">
    <span className="text-[20px] font-semibold text-[#1F2937]">{label}</span>
    <span className="text-[24px] text-[#1F2937]">{value}</span>
  </div>
);

const DeliveryMode = ({ active, icon, label, sub }) => (
  <div className={`flex-1 border border-[#00000033] rounded-xl p-3 flex flex-col items-center ${active ? "bg-[#FAFAFA]" : ""}`}>
    <div className={active ? "text-[#2A9D8F]" : "text-gray-400"}>{icon}</div>
    <span className={`font-semibold text-[16px] ${active ? "" : "text-gray-400"}`}>{label}</span>
    <span className={`text-[12px] ${active ? "text-gray-500" : "text-gray-400"}`}>{sub}</span>
  </div>
);

export default MyBasket;
