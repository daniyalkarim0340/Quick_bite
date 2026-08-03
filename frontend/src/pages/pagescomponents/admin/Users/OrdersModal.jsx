import { ShoppingBag } from "lucide-react";
import { ModalWrapper } from "../../../../Components/UI/admin/Adminshared";
import Button from "../../../../Components/UI/Button";
import { UserOrderModalSkeleton } from "../../../../Components/reactkeleton";

const OrdersModal = ({ user, orders, loading, onClose, t }) => (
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
                order.status === "delivered" ? "bg-green-100 text-green-600"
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
      <Button onClick={onClose} className="px-6 py-2 border rounded-xl hover:bg-gray-50 text-sm font-medium">{t("admin.shared.close")}</Button>
    </div>
  </ModalWrapper>
);

export default OrdersModal;
