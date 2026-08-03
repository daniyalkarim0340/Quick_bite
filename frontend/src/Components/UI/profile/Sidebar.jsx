import { LuUser, LuClipboardList, LuLock, LuSettings2, LuLayoutDashboard } from "react-icons/lu";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import Button from "../Button";

const navItems = [
  { id: "profile", labelKey: "myProfile", Icon: LuUser },
  { id: "password", labelKey: "changePassword", Icon: LuLock },
  { id: "orders", labelKey: "orderHistory", Icon: LuClipboardList },
  { id: "preferences", labelKey: "preferences", Icon: LuSettings2 },
];

const Sidebar = ({ activeTab, setActiveTab, user }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const isAdmin = user?.role === "admin";

  return (
    <aside className="w-full lg:w-[280px] xl:w-[300px] bg-[#1F2937] flex flex-col min-h-screen shrink-0">
      {/* Brand / Header */}
      <div className="px-8 pt-10 pb-8 border-b border-white/10">
        <h2 className="text-xl font-black text-white tracking-tight">
          {t("profile.sidebar.title")}
        </h2>
        <p className="text-white/40 text-xs mt-1 font-medium">
          {t("profile.sidebar.subtitle")}
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1 p-4 flex-1">
        {isAdmin && (
          <Button
            type="button"
            onClick={() => navigate("/admin/dashboard")}
            className="flex items-center gap-3 px-4 py-3.5 rounded-2xl text-[15px] font-bold w-full text-left transition-all duration-200 text-white/60 hover:bg-white/8 hover:text-white mb-1"
          >
            <span className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 bg-white/10 transition-colors duration-200">
              <LuLayoutDashboard size={16} />
            </span>
            {t("profile.sidebar.dashboard", "Dashboard")}
          </Button>
        )}

        {navItems.map((item) => {
          const { id, labelKey, Icon } = item;
          const isActive = activeTab === id;
          return (
            <Button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl text-[15px] font-bold w-full text-left transition-all duration-200 ${
                isActive
                  ? "bg-[#E63946] text-white shadow-lg shadow-orange-900/30"
                  : "text-white/60 hover:bg-white/8 hover:text-white"
              }`}
            >
              <span
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-200 ${
                  isActive ? "bg-white/20" : "bg-white/10"
                }`}
              >
                <Icon size={16} />
              </span>
              {t(`profile.sidebar.${labelKey}`)}
            </Button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-8 py-6 border-t border-white/10">
        <p className="text-white/25 text-xs font-medium">
          &copy; {new Date().getFullYear()} FoodApp
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
