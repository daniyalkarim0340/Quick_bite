import React, { useEffect, useState } from "react";
import { LuClipboardList, LuArrowRight, LuLoaderCircle } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import { ADMINORDER_PAGE_API } from "../../../api/adminapis/adminOrderapi";
import { useTranslation } from "react-i18next";
import Button from "../Button";

const formatDate = (value) => {
  if (!value) return "N/A";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const OrderHistoryPanel = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await ADMINORDER_PAGE_API.getMyOrders();
        setOrders(Array.isArray(response?.data?.data) ? response.data.data : []);
      } catch (err) {
        setError(
          err?.response?.data?.message || "Failed to load your orders.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className="max-w-4xl mx-auto w-full p-6 sm:p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900">{t("profile.orderHistory.title")}</h1>
        <p className="text-gray-500 text-sm mt-0.5">
          {t("profile.orderHistory.subtitle")}
        </p>
      </div>

      {loading ? (
        <div className="bg-white rounded-3xl border border-gray-100 flex flex-col items-center justify-center py-20 px-8 text-center">
          <LuLoaderCircle size={30} className="animate-spin text-[#E63946]" />
          <p className="mt-4 text-sm font-bold text-gray-500">
            {t("profile.orderHistory.loading")}
          </p>
        </div>
      ) : error ? (
        <div className="bg-white rounded-3xl border border-red-100 py-10 px-8 text-center">
          <h3 className="text-lg font-black text-gray-900">
            {t("profile.orderHistory.errorLoad")}
          </h3>
          <p className="mt-2 text-sm text-red-500">{error}</p>
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white rounded-3xl border border-gray-100 flex flex-col items-center justify-center py-20 px-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-orange-50 flex items-center justify-center mb-5">
            <LuClipboardList size={28} className="text-[#E63946]" />
          </div>

          <h3 className="text-lg font-black text-gray-900">{t("profile.orderHistory.noOrders")}</h3>
          <p className="text-gray-400 text-sm max-w-xs mt-2 leading-relaxed">
            {t("profile.orderHistory.emptyMessage")}
          </p>

          <Button
            type="button"
            onClick={() => navigate("/restaurant")}
            className="mt-6 flex items-center gap-2 bg-[#1F2937] hover:bg-[#E63946] text-white text-sm font-black px-6 py-3 rounded-2xl transition-colors"
          >
            {t("profile.orderHistory.browseMenu")}
            <LuArrowRight size={15} />
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white rounded-3xl border border-gray-100 p-6"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase">
                    {t("profile.orderHistory.trackingId")}
                  </p>
                  <p className="mt-1 text-lg font-black text-[#E63946]">
                    {order.trackingId || "N/A"}
                  </p>
                  <p className="mt-2 text-sm text-gray-500">
                    {t("profile.orderHistory.orderDate")}: {formatDate(order.createdAt)}
                  </p>
                </div>

                <Button
                  type="button"
                  onClick={() => navigate("/track-order")}
                  className="shrink-0 flex items-center justify-center gap-2 bg-[#1F2937] hover:bg-[#E63946] text-white text-sm font-black px-5 py-3 rounded-2xl transition-colors"
                >
                  {t("profile.orderHistory.openTrack")}
                  <LuArrowRight size={15} />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistoryPanel;

