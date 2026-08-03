// ─────────────────────────────────────────────
// UserOrdersModal.jsx
// Props: user, orders, loading, onClose, t
// ─────────────────────────────────────────────
import { ShoppingBag, X, Info, MessageSquare } from "lucide-react";
import { ModalWrapper, LoadingSpinner } from "../Adminshared";
import { UserOrderModalSkeleton } from "../../../reactkeleton";
import Button from "../../Button";

export const UserOrdersModal = ({ user, orders, loading, onClose, t }) => (
  <ModalWrapper onClose={onClose} maxWidth="max-w-lg">
    <div className="flex items-center gap-3 mb-6">
      <div className="bg-orange-100 p-2 rounded-xl">
        <ShoppingBag size={22} className="text-orange-500" />
      </div>
      <div>
        <h2 className="text-xl font-bold text-gray-800">{t("admin.users.orderHistory")}</h2>
        <p className="text-sm text-gray-500">{user?.name} · {user?.email}</p>
      </div>
    </div>

    {loading ? (
      <UserOrderModalSkeleton />
    ) : orders.length === 0 ? (
      <div className="text-center py-10 text-gray-400">
        <ShoppingBag size={40} className="mx-auto mb-3 opacity-30" />
        <p className="font-medium">{t("admin.users.noOrders")}</p>
      </div>
    ) : (
      <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
        {orders.map((order) => (
          <div key={order._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
            <div>
              <p className="font-semibold text-gray-800 text-sm">#{order._id.slice(-8).toUpperCase()}</p>
              <p className="text-xs text-gray-400 mt-0.5">
                {new Date(order.createdAt).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" })}
              </p>
            </div>
            <div className="text-right">
              <p className="font-bold text-green-600 text-sm">Rs. {order.totalPrice?.toLocaleString()}</p>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                order.status === "delivered"  ? "bg-green-100 text-green-600"
                : order.status === "cancelled" ? "bg-red-100 text-red-500"
                : "bg-yellow-100 text-yellow-600"
              }`}>
                {order.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    )}

    <div className="mt-6 pt-4 border-t border-gray-100 flex justify-end">
      <Button onClick={onClose} className="px-6 py-2 border rounded-xl hover:bg-gray-50 text-sm font-medium">
        {t("admin.shared.close")}
      </Button>
    </div>
  </ModalWrapper>
);

// ─────────────────────────────────────────────
// PartnerDetailModal.jsx
// Props: partner, onClose
// ─────────────────────────────────────────────
const DetailBox = ({ label, value }) => (
  <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">{label}</label>
    <span className="text-sm font-bold text-gray-800 break-all">{value || "Not Provided"}</span>
  </div>
);

export const PartnerDetailModal = ({ partner, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4">
    <div className="bg-white w-full max-w-2xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center p-6 border-b border-gray-100">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Partner Details</h2>
          <p className="text-[10px] text-gray-400 font-mono uppercase mt-1 tracking-widest">
            System Record ID: {partner._id}
          </p>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
          <X size={24} />
        </button>
      </div>

      {/* Body */}
      <div className="p-8 overflow-y-auto space-y-6">
        <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
          <label className="text-xs font-bold text-blue-600 uppercase tracking-widest">Business Legal Name</label>
          <div className="text-3xl font-black text-gray-900 mt-1">{partner.businessName}</div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <DetailBox label="Primary Contact" value={partner.contactName} />
          <DetailBox label="Contact Phone"   value={partner.phone} />
        </div>
        <DetailBox label="Registered Email Address" value={partner.email} />
        <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
          <div className="flex items-center gap-2 mb-3">
            <MessageSquare size={16} className="text-gray-400" />
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Business Introduction</span>
          </div>
          <p className="text-gray-700 leading-relaxed italic text-sm">
            "{partner.message || "The partner has not provided a specific business bio or message at this time."}"
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
        <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
          <Info size={14} />
          <span>Record created: {partner.createdAt ? new Date(partner.createdAt).toLocaleDateString() : 'N/A'}</span>
        </div>
        <button onClick={onClose}
          className="px-8 py-2.5 bg-white border border-gray-200 text-gray-700 font-bold rounded-xl
            hover:bg-gray-100 transition-all text-sm shadow-sm">
          Close View
        </button>
      </div>
    </div>
  </div>
);