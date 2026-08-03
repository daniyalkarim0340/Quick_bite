import { useEffect, useState } from "react";
import { MapPin, Phone, Package, ShoppingBag, ClipboardList } from "lucide-react";
import {
  ModalWrapper, LoadingSpinner,
  PaymentBadge, StatusBadge,
} from "../Adminshared";
import Button from "../../Button";
import { OrderDetailModalSkeleton } from "../../../reactkeleton";
import { ADMINORDER_PAGE_API } from "../../../../api/adminapis/adminOrderapi";

export const OrderDetailModal = ({ orderId, onClose, t }) => {
  const [order,   setOrder]   = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await ADMINORDER_PAGE_API.getOrderById(orderId);
        setOrder(data?.data || null);
      } catch (err) {
        console.error("OrderDetailModal:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, [orderId]);

  const getImg = (img) => {
    if (!img) return null;
    if (typeof img === "string") {
      if (img.startsWith("http")) return img;
      const m = img.match(/secure_url:\s*['"]([^'"]+)['"]/);
      return m ? m[1] : null;
    }
    return img?.secure_url || null;
  };

  return (
    <ModalWrapper onClose={onClose} maxWidth="max-w-xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 shrink-0">
        <div className="bg-orange-100 p-2 rounded-xl">
          <ClipboardList size={22} className="text-orange-500" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-800">{t("admin.orders.orderDetail")}</h2>
          {order && (
            <>
              <p className="text-sm text-gray-500">#{order._id.slice(-8).toUpperCase()}</p>
              {order.trackingId && (
                <p className="text-xs text-orange-500 font-semibold mt-0.5">
                  {t("admin.orders.track")}: {order.trackingId}
                </p>
              )}
            </>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {loading ? (
          <OrderDetailModalSkeleton />
        ) : !order ? (
          <div className="text-center py-14 text-gray-400">
            <Package size={40} className="mx-auto mb-3 opacity-30" />
            <p className="font-medium">{t("admin.orders.orderNotFound")}</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Customer */}
            <div className="bg-gray-50 rounded-2xl p-4">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
                {t("admin.orders.customer")}
              </p>
              <div className="flex items-center gap-3">
                {order.user?.profileImage?.secure_url ? (
                  <img src={order.user.profileImage.secure_url} alt={order.user.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-orange-100" />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-sm shrink-0">
                    {order.user?.name?.charAt(0).toUpperCase() || "?"}
                  </div>
                )}
                <div>
                  <p className="font-bold text-gray-800 text-sm">{order.user?.name || "Unknown"}</p>
                  <p className="text-xs text-gray-400">{order.user?.email}</p>
                </div>
              </div>
            </div>

            {/* Items */}
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-3">
                {t("admin.orders.items")} ({order.items?.length})
              </p>
              <div className="space-y-3">
                {order.items?.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                    {getImg(item.image) ? (
                      <img src={getImg(item.image)} alt={item.name}
                        className="w-12 h-12 rounded-xl object-cover shrink-0 border border-gray-200" />
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
                        <ShoppingBag size={18} className="text-orange-300" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-800 text-sm truncate">{item.name}</p>
                      {item.size && (
                        <p className="text-xs text-gray-400">{t("admin.orders.size")}: {item.size}</p>
                      )}
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-bold text-gray-800">
                        Rs. {(item.price * item.quantity).toLocaleString()}
                      </p>
                      <p className="text-xs text-gray-400">
                        {item.quantity} × Rs. {item.price?.toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            {order.description && (
              <div className="bg-gray-50 rounded-2xl p-4">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
                  {t("description", "Order Description")}
                </p>
                <div 
                  className="text-sm text-gray-700 description-content"
                  dangerouslySetInnerHTML={{ __html: order.description }}
                />
              </div>
            )}

            {/* Delivery Address */}
            {order.deliveryAddress && (
              <div className="bg-gray-50 rounded-2xl p-4">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
                  {t("admin.orders.deliveryAddress")}
                </p>
                <div className="flex items-start gap-2">
                  <MapPin size={15} className="text-orange-400 mt-0.5 shrink-0" />
                  <p className="text-sm text-gray-700">
                    {[order.deliveryAddress.street, order.deliveryAddress.city].filter(Boolean).join(", ")}
                  </p>
                </div>
                {order.deliveryAddress.phone && (
                  <div className="flex items-center gap-2 mt-1.5">
                    <Phone size={14} className="text-orange-400 shrink-0" />
                    <p className="text-sm text-gray-700">{order.deliveryAddress.phone}</p>
                  </div>
                )}
              </div>
            )}

            {/* Payment Summary */}
            <div className="bg-gray-50 rounded-2xl p-4">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-3">
                {t("admin.orders.payment")}
              </p>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-500">{t("admin.orders.method")}</span>
                <PaymentBadge method={order.paymentMethod || "unknown"} />
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-500">{t("admin.orders.paymentStatus")}</span>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                  order.isPaid ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"
                }`}>
                  {order.isPaid ? t("admin.orders.paid") : t("admin.orders.unpaid")}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-gray-200 mt-2">
                <span className="text-sm font-bold text-gray-700">{t("admin.orders.totalAmount")}</span>
                <span className="text-lg font-extrabold text-orange-500">
                  Rs. {order.totalAmount?.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">{t("admin.orders.orderStatus")}</span>
              <StatusBadge status={order.status} />
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-6 pt-4 border-t border-gray-100 flex justify-end shrink-0">
        <Button type="button" onClick={onClose}
          className="px-6 py-2 border rounded-xl hover:bg-gray-50 text-sm font-medium transition-colors">
          {t("admin.orders.close")}
        </Button>
      </div>
    </ModalWrapper>
  );
};