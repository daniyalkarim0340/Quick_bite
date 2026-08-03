import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { MdFastfood, MdPeople } from "react-icons/md";
import { RiOrderPlayFill } from "react-icons/ri";
import { FaTrophy } from "react-icons/fa";
import { dashdata } from "../../api/adminapis/dashboardpage";
import { useSocket } from "../../hooks/useSocket";
import {
  DashboardStatCard,
  DashboardSectionCard,
  RecentOrdersList,
  TopSellingList,
  LowStockList,
} from "../pagescomponents/admin/Dashboard";

const Dashboard = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [totalOrders, setTotalOrders] = useState("-");
  const [totalProducts, setTotalProducts] = useState("-");
  const [totalUsers, setTotalUsers] = useState("-");
  const [recentOrders, setRecentOrders] = useState([]);
  const [topSelling, setTopSelling] = useState([]);
  const [lowStock, setLowStock] = useState([]);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await dashdata.dashboard();
        const { stats, recentOrders, topSellingProducts, lowStockProducts } = res.data.data;
        setTotalOrders(stats.totalOrders);
        setTotalProducts(stats.totalProducts);
        setTotalUsers(stats.totalUsers);
        setRecentOrders(recentOrders);
        setTopSelling(topSellingProducts);
        setLowStock(lowStockProducts);
      } catch (error) {
        console.error("Dashboard fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  const onOrderEvent = useCallback(({ action, order }) => {
    if (action === "created" && order) {
      setTotalOrders((n) => (typeof n === "number" ? n + 1 : n));
      setRecentOrders((prev) => [order, ...prev].slice(0, 5));
    }
    if (action === "updated" && order) {
      setRecentOrders((prev) =>
        prev.map((o) => (o._id === order._id ? { ...o, ...order } : o))
      );
    }
  }, []);
  useSocket("order:event", onOrderEvent);

  return (
    <div className="p-4 sm:p-6">
      <div className="mb-4 sm:mb-6">
        <h1 className="text-[16px] sm:text-[18px] font-semibold text-gray-800 font-poppins">{t("admin.dashboardPage.title")}</h1>
        <p className="text-[12px] text-gray-500 mt-0.5 font-poppins">{t("admin.dashboardPage.welcome")}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
        <DashboardStatCard label={t("admin.dashboardPage.totalOrders")} value={totalOrders} loading={loading} iconBg="bg-orange-50" icon={<RiOrderPlayFill className="text-[#E63946] text-xl sm:text-2xl" />} />
        <DashboardStatCard label={t("admin.dashboardPage.totalProducts")} value={totalProducts} loading={loading} iconBg="bg-green-50" icon={<MdFastfood className="text-green-700 text-xl sm:text-2xl" />} />
        <DashboardStatCard label={t("admin.dashboardPage.totalUsers")} value={totalUsers} loading={loading} iconBg="bg-blue-50" icon={<MdPeople className="text-blue-700 text-xl sm:text-2xl" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <DashboardSectionCard title={t("admin.dashboardPage.recentOrders")} icon={<RiOrderPlayFill className="text-[#E63946] text-base" />} onViewAll={() => navigate("/admin/dashboard/orders")} loading={loading} t={t}>
          <RecentOrdersList orders={recentOrders} t={t} />
        </DashboardSectionCard>

        <DashboardSectionCard title={t("admin.dashboardPage.topSelling")} icon={<FaTrophy className="text-[#E63946] text-base" />} onViewAll={() => navigate("/admin/dashboard/products")} loading={loading} t={t}>
          <TopSellingList products={topSelling} t={t} />
        </DashboardSectionCard>

        <DashboardSectionCard title={t("admin.dashboardPage.lowStock")} onViewAll={() => navigate("/admin/dashboard/products?filter=low-stock")} loading={loading} t={t}>
          <LowStockList products={lowStock} t={t} />
        </DashboardSectionCard>
      </div>
    </div>
  );
};

export default Dashboard;

