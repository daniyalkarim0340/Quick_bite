import { StatusBadge } from "../../../../Components/UI/admin/Adminshared";

const RecentOrdersList = ({ orders, t }) => {
  if (orders.length === 0)
    return <p className="text-gray-400 text-[13px] font-poppins text-center py-10">{t("admin.dashboardPage.noOrders")}</p>;

  return (
    <ul className="space-y-3">
      {orders.map((order) => (
        <li
          key={order._id}
          className="flex items-center justify-between gap-2 pb-3 border-b border-gray-50 last:border-0 last:pb-0"
        >
          <div className="flex-1 min-w-0">
            <p className="text-[12px] font-medium text-gray-800 font-poppins truncate">
              {order.user?.name ?? "Guest"}
            </p>
            <p className="text-[11px] text-gray-400 font-poppins">Rs {order.totalAmount}</p>
          </div>
          <StatusBadge status={order.status} />
        </li>
      ))}
    </ul>
  );
};

export default RecentOrdersList;
