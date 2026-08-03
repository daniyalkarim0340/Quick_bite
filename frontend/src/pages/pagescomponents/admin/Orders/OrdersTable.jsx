import { Eye, Pencil, Trash2 } from "lucide-react";
import { PaymentBadge, StatusBadge } from "../../../../Components/UI/admin/Adminshared";
import OverflowMenu from "../../../../Components/UI/admin/OverflowMenu";

const OrdersTable = ({ orders, t, onView, onEdit, onDelete }) => (
  <div className="overflow-x-auto">
    <table className="w-full text-left border-collapse">
      <thead>
        <tr className="bg-gray-50 text-gray-600 uppercase text-xs font-bold tracking-wider">
          <th className="p-5">{t("admin.orders.orderId")}</th>
          <th className="p-5">{t("admin.orders.trackingId")}</th>
          <th className="p-5">{t("admin.orders.customer")}</th>
          <th className="p-5">{t("admin.orders.items")}</th>
          <th className="p-5">{t("admin.orders.totalAmount")}</th>
          <th className="p-5">{t("admin.orders.payment")}</th>
          <th className="p-5">{t("admin.orders.orderStatus")}</th>
          <th className="p-5">{t("admin.orders.date")}</th>
          <th className="p-5 text-right">{t("admin.orders.actions")}</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-100">
        {orders.map((order) => (
          <tr key={order._id} className="hover:bg-orange-50/30 transition-colors group">
            <td className="p-5">
              <span className="font-mono text-xs font-bold text-gray-700 bg-gray-100 px-2.5 py-1 rounded-lg">
                #{order._id.slice(-8).toUpperCase()}
              </span>
            </td>
            <td className="p-5">
              {order.trackingId ? (
                <span className="font-mono text-xs font-semibold text-orange-600 bg-orange-50 px-2.5 py-1 rounded-lg border border-orange-100">
                  {order.trackingId}
                </span>
              ) : <span className="text-xs text-gray-400">-</span>}
            </td>
            <td className="p-5">
              <div className="flex items-center gap-3">
                {order.user?.profileImage?.secure_url ? (
                  <img src={order.user.profileImage.secure_url} alt={order.user.name}
                    className="w-9 h-9 rounded-full object-cover border-2 border-orange-100 shrink-0" />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-sm shrink-0">
                    {order.user?.name?.charAt(0).toUpperCase() || "?"}
                  </div>
                )}
                <div>
                  <p className="font-bold text-gray-800 text-sm">{order.user?.name || t("admin.orders.deletedUser")}</p>
                  <p className="text-xs text-gray-400">{order.user?.email}</p>
                </div>
              </div>
            </td>
            <td className="p-5">
              <span className="text-sm text-gray-600 font-medium">
                {order.items?.length ?? 0} {order.items?.length === 1 ? t("admin.orders.item") : t("admin.orders.items")}
              </span>
            </td>
            <td className="p-5">
              <p className="font-bold text-green-600 text-sm">Rs. {order.totalAmount?.toLocaleString()}</p>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                order.isPaid ? "bg-green-100 text-green-700" : "bg-red-100 text-red-500"
              }`}>
                {order.isPaid ? t("admin.orders.paid") : t("admin.orders.unpaid")}
              </span>
            </td>
            <td className="p-5"><PaymentBadge method={order.paymentMethod || "unknown"} /></td>
            <td className="p-5">
              <StatusBadge status={order.status || "pending"} t={t} />
            </td>
            <td className="p-5 text-sm text-gray-500">
              {new Date(order.createdAt).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" })}
            </td>
            <td className="p-5">
              <div className="flex justify-end">
                <OverflowMenu
                  actions={[
                    { label: "View",   icon: Eye,    onClick: () => onView(order._id),  color: "text-orange-500" },
                    { label: "Edit",   icon: Pencil, onClick: () => onEdit(order._id),  color: "text-blue-500"   },
                    { label: "Delete", icon: Trash2, onClick: () => onDelete(order),    danger: true, separator: true },
                  ]}
                />
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default OrdersTable;
