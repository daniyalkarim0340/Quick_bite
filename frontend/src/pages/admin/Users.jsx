import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import {
  Users, ShieldOff, ShieldCheck, UserCircle2,
} from "lucide-react";
import { ADMINUSER_PAGE_API } from "../../api/adminapis/userspage";
import {
  StatCard, SearchBar,
  TableEmptyState,
} from "../../Components/UI/admin/Adminshared";
import Button from "../../Components/UI/Button";
import { AdminRowSkeleton } from "../../Components/reactkeleton";
import { Pagination } from "../pagescomponents/browsemenu";
import {
  OrdersModal,
  DeleteConfirmModal,
  BlockConfirmModal,
  UsersTable,
} from "../pagescomponents/admin/Users";

const USERS_PER_PAGE = 10;

// ─────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────
const UsersPage = () => {
  const { t } = useTranslation();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);
  const [activeUsers, setActiveUsers] = useState(0);
  const [blockedUsers, setBlockedUsers] = useState(0);
  const [showOrdersModal, setShowOrdersModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [userOrders, setUserOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  // Elite Confirmation States
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [confirmBlock, setConfirmBlock] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => { setSearch(searchInput); setCurrentPage(1); }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const handleFilterChange = (status) => {
    setFilterStatus(status);
    setCurrentPage(1);
  };

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({ page: currentPage, limit: USERS_PER_PAGE });
      if (search.trim()) params.append("search", search.trim());
      if (filterStatus === "active") params.append("isBlocked", "false");
      if (filterStatus === "blocked") params.append("isBlocked", "true");

      const { data } = await ADMINUSER_PAGE_API.getallusers(params.toString());
      setUsers(data?.data || []);
      if (data?.pagination) { setTotalUsers(data.pagination.total ?? 0); setTotalPages(data.pagination.totalPages ?? 1); }
      if (data?.stats) { setActiveUsers(data.stats.active ?? 0); setBlockedUsers(data.stats.blocked ?? 0); }
    } catch (err) {
      console.error("Error fetching users:", err);
    } finally {
      setLoading(false);
    }
  }, [currentPage, search, filterStatus]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const getSuggestions = useCallback(async (q) => {
    const params = new URLSearchParams({ page: 1, limit: 8, search: q });
    const { data } = await ADMINUSER_PAGE_API.getallusers(params.toString());
    return (data?.data || []).slice(0, 8).map((u) => ({
      id: u._id,
      label: u.name || u.email,
    }));
  }, []);

  const executeToggleBlock = async () => {
    if (!confirmBlock) return;
    try {
      setSubmitting(true);
      if (confirmBlock.isBlocked) await ADMINUSER_PAGE_API.unblockUser(confirmBlock._id);
      else await ADMINUSER_PAGE_API.blockUser(confirmBlock._id);
      setConfirmBlock(null);
      await fetchUsers();
    } catch (err) {
      console.error("Block Error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  const executeDelete = async () => {
    if (!confirmDelete) return;
    try {
      setSubmitting(true);
      await ADMINUSER_PAGE_API.deleteUser(confirmDelete._id);
      setConfirmDelete(null);
      await fetchUsers();
    } catch (err) {
      console.error("Delete Error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleViewOrders = async (user) => {
    setSelectedUser(user);
    setShowOrdersModal(true);
    setOrdersLoading(true);
    try {
      const { data } = await ADMINUSER_PAGE_API.getUserOrders(user._id);
      setUserOrders(data?.orders || data || []);
    } catch {
      setUserOrders([]);
    } finally {
      setOrdersLoading(false);
    }
  };

  const closeOrdersModal = () => { setShowOrdersModal(false); setSelectedUser(null); setUserOrders([]); };

  return (
    <div className="p-6 bg-gray-50 min-h-screen font-sans text-gray-900">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold flex items-center gap-3">
            <Users className="text-orange-500" size={32} /> {t("admin.users.title")}
          </h1>
          <p className="text-gray-500 mt-1">{t("admin.users.subtitle")}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatCard icon={Users} label={t("admin.users.total")} value={totalUsers} color="bg-orange-500" />
        <StatCard icon={ShieldCheck} label={t("admin.users.activeUsers")} value={activeUsers} color="bg-green-500" />
        <StatCard icon={ShieldOff} label={t("admin.users.blockedUsers")} value={blockedUsers} color="bg-red-500" />
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-sm mb-8 flex flex-col md:flex-row gap-4">
        <SearchBar
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          onClear={() => { setSearchInput(""); setSearch(""); }}
          onSelect={(item) => setSearchInput(item.label)}
          getSuggestions={getSuggestions}
          placeholder={t("admin.users.searchPlaceholder")}
        />
        <div className="flex items-center gap-2 shrink-0">
          {["all", "active", "blocked"].map((status) => (
            <Button key={status} onClick={() => handleFilterChange(status)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold capitalize transition-all border ${
                filterStatus === status
                  ? "bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-100"
                  : "border-gray-200 text-gray-600 hover:bg-gray-50"}`}>
              {status === "all" ? t("admin.users.total") : status === "active" ? t("admin.users.active") : t("admin.users.blocked")}
            </Button>
          ))}
        </div>
      </div>

      <div className="bg-white shadow-sm rounded-2xl overflow-hidden border border-gray-100">
        {loading ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-600 uppercase text-xs font-bold tracking-wider">
                  {[t("admin.users.name"), "Role", t("admin.users.status"), "Orders", "Joined", t("admin.users.actions")].map((h) => (
                    <th key={h} className={`p-5 ${h === t("admin.users.actions") ? "text-right" : ""}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <AdminRowSkeleton cols={6} count={5} />
              </tbody>
            </table>
          </div>
        ) : users.length === 0 ? <TableEmptyState icon={UserCircle2} message={t("admin.shared.noData")} />
         : (
          <UsersTable
            users={users}
            t={t}
            onViewOrders={handleViewOrders}
            onBlock={setConfirmBlock}
            onDelete={setConfirmDelete}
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

      {showOrdersModal && (
        <OrdersModal user={selectedUser} orders={userOrders} loading={ordersLoading} onClose={closeOrdersModal} t={t} />
      )}


      <DeleteConfirmModal
        isOpen={!!confirmDelete}
        onCancel={() => setConfirmDelete(null)}
        onConfirm={executeDelete}
        submitting={submitting}
        t={t}
      />
      

      <BlockConfirmModal
        isOpen={!!confirmBlock}
        user={confirmBlock}
        onCancel={() => setConfirmBlock(null)}
        onConfirm={executeToggleBlock}
        submitting={submitting}
        t={t}
      />
    </div>
  );
};

export default UsersPage;