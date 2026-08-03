import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import {
  ShoppingBag,
  ClipboardList, Truck, CheckCircle2, XCircle,
  Clock, CookingPot, Trash2, Plus,
} from "lucide-react";
import { ADMINORDER_PAGE_API } from "../../api/adminapis/adminOrderapi";
import {
  StatCard, SearchBar,
  TableEmptyState, STATUS_CONFIG,
  ConfirmModal,
} from "../../Components/UI/admin/Adminshared";
import { OrderDetailModal } from "../../Components/UI/admin/adminModals/OrderDetailModal";
import { CreateOrderModal } from "../../Components/UI/admin/adminModals/CreateOrderModal";
import { EditOrderModal } from "../../Components/UI/admin/adminModals/EditOrderModal";
import Button from "../../Components/UI/Button";
import { AdminRowSkeleton } from "../../Components/reactkeleton";
import { OrdersTable } from "../pagescomponents/admin/Orders";
import { Pagination } from "../pagescomponents/browsemenu";
import { useSocket } from "../../hooks/useSocket";

const ORDERS_PER_PAGE = 20;

const OrdersPage = () => {
  const { t } = useTranslation();
  const [orders,           setOrders]           = useState([]);
  const [loading,          setLoading]          = useState(false);

  const [deletingOrder,    setDeletingOrder]    = useState(null);
  const [deletingLoading,  setDeletingLoading]  = useState(false);
  const [showCreateModal,  setShowCreateModal]  = useState(false);
  const [searchInput,      setSearchInput]      = useState("");
  const [search,           setSearch]           = useState("");
  const [filterStatus,     setFilterStatus]     = useState("all");
  const [currentPage,      setCurrentPage]      = useState(1);
  const [totalPages,       setTotalPages]       = useState(1);
  const [selectedOrderId,  setSelectedOrderId]  = useState(null);
  const [editingOrderId,   setEditingOrderId]   = useState(null);
  const [stats, setStats] = useState({
    total: 0, pending: 0, preparing: 0,
    out_for_delivery: 0, delivered: 0, cancelled: 0,
  });

  useEffect(() => {
    const timer = setTimeout(() => { setSearch(searchInput); setCurrentPage(1); }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const handleFilterChange = (status) => {
    setFilterStatus(status);
    setCurrentPage(1);
  };

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({ page: currentPage, limit: ORDERS_PER_PAGE });
      if (search.trim())          params.append("search", search.trim());
      if (filterStatus !== "all") params.append("status", filterStatus);
      const { data } = await ADMINORDER_PAGE_API.getAllOrders(params.toString());
      setOrders(data?.data || []);
      if (data?.pagination) setTotalPages(data.pagination.totalPages ?? 1);
      if (data?.stats)      setStats(data.stats);
    } catch (err) {
      console.error("Error fetching orders:", err);
    } finally {
      setLoading(false);
    }
  }, [currentPage, search, filterStatus]);

  useEffect(() => { fetchOrders(); }, [fetchOrders]);

  const onOrderEvent = useCallback(() => { fetchOrders(); }, [fetchOrders]);
  useSocket("order:event", onOrderEvent);

  const getSuggestions = useCallback(async (q) => {
    const params = new URLSearchParams({ page: 1, limit: 8, search: q });
    const { data } = await ADMINORDER_PAGE_API.getAllOrders(params.toString());
    return (data?.data || []).slice(0, 8).map((o) => ({
      id: o._id,
      label: o.trackingId || o.user?.name || o.user?.email || o._id,
    }));
  }, []);

  const executeDelete = async () => {
    if (!deletingOrder) return;
    try {
      setDeletingLoading(true);
      await ADMINORDER_PAGE_API.deleteOrder(deletingOrder._id);
      setDeletingOrder(null);
      await fetchOrders();
    } catch (err) {
      console.error("Delete Error:", err);
    } finally {
      setDeletingLoading(false);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen font-sans text-gray-900">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold flex items-center gap-3">
            <ShoppingBag className="text-orange-500" size={32} /> {t("admin.orders.title")}
          </h1>
          <p className="text-gray-500 mt-1">{t("admin.orders.subtitle")}</p>
        </div>
        <Button type="button" onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5
            rounded-xl font-bold text-sm shadow-lg shadow-orange-100 transition-all shrink-0">
          <Plus size={18} /> {t("admin.orders.createOrder", "Create Order")}
        </Button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        <StatCard icon={ShoppingBag}  label={t("admin.orders.total")}     value={stats.total}            color="bg-orange-500" />
        <StatCard icon={Clock}        label={t("admin.orders.pending")}   value={stats.pending}          color="bg-yellow-500" />
        <StatCard icon={CookingPot}   label={t("admin.orders.preparing")} value={stats.preparing}        color="bg-blue-500" />
        <StatCard icon={Truck}        label={t("admin.orders.onTheWay")}  value={stats.out_for_delivery} color="bg-purple-500" />
        <StatCard icon={CheckCircle2} label={t("admin.orders.delivered")} value={stats.delivered}        color="bg-green-500" />
        <StatCard icon={XCircle}      label={t("admin.orders.cancelled")} value={stats.cancelled}        color="bg-red-500" />
      </div>

      {/* Search + Status Filter */}
      <div className="bg-white p-4 rounded-2xl shadow-sm mb-8 flex flex-col md:flex-row gap-4">
        <SearchBar
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          onClear={() => { setSearchInput(""); setSearch(""); setCurrentPage(1); }}
          onSelect={(item) => setSearchInput(item.label)}
          getSuggestions={getSuggestions}
          placeholder={t("admin.orders.searchPlaceholder")}
        />
        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          {["all", ...Object.keys(STATUS_CONFIG)].map((status) => (
            <Button key={status} type="button" onClick={() => handleFilterChange(status)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold capitalize transition-all border whitespace-nowrap ${
                filterStatus === status
                  ? "bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-100"
                  : "border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}>
              {status === "all" ? t("admin.orders.all") : STATUS_CONFIG[status]?.label || status}
            </Button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white shadow-sm rounded-2xl overflow-hidden border border-gray-100">
        {loading ? (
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
                <AdminRowSkeleton cols={9} count={5} />
              </tbody>
            </table>
          </div>
        ) : orders.length === 0 ? <TableEmptyState icon={ShoppingBag} message={t("admin.orders.noOrdersFound")} />
          : (
            <OrdersTable
              orders={orders}
              t={t}
              onView={setSelectedOrderId}
              onEdit={setEditingOrderId}
              onDelete={setDeletingOrder}
            />
          )}
      </div>

      {!loading && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}

      {/* Modals — all imported from AdminModals */}
      {selectedOrderId && (
        <OrderDetailModal orderId={selectedOrderId} onClose={() => setSelectedOrderId(null)} t={t} />
      )}
      {showCreateModal && (
        <CreateOrderModal onClose={() => setShowCreateModal(false)} onSuccess={fetchOrders} t={t} />
      )}
      {editingOrderId && (
        <EditOrderModal orderId={editingOrderId} onClose={() => setEditingOrderId(null)} onSuccess={fetchOrders} t={t} />
      )}
      {deletingOrder && (
        <ConfirmModal icon={Trash2} iconBg="bg-red-50" iconColor="text-red-500"
          title={t("admin.orders.deleteOrder")}
          message={`Order #${deletingOrder._id.slice(-8).toUpperCase()} — ${t("admin.orders.deleteConfirm")}`}
          confirmLabel={t("admin.orders.confirm")} confirmClass="bg-red-500 hover:bg-red-600 shadow-red-100"
          cancelLabel={t("admin.orders.cancel")} onConfirm={executeDelete}
          onCancel={() => setDeletingOrder(null)} loading={deletingLoading} />
      )}
    </div>
  );
};

export default OrdersPage;