// src/Components/UI/admin/Sidebar.jsx

import { createContext, useContext, useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  MdDashboard,
  MdFastfood,
  MdPeople,
  MdLocalOffer,
  MdLogout,
  MdRateReview,
  MdClose,
  MdBusiness,
  MdLocalShipping,
} from "react-icons/md";
import { RiOrderPlayFill } from "react-icons/ri";
import { BiCategory } from "react-icons/bi";
import { useTranslation } from "react-i18next";
import Button from "../../Button";

// ─────────────────────────────────────────────
// Context
// ─────────────────────────────────────────────
const SidebarContext = createContext({
  isOpen: false,
  toggle: () => {},
  close: () => {},
});

export const useSidebarToggle = () => useContext(SidebarContext);

// ─────────────────────────────────────────────
// SidebarProvider  —  used once in Adminlayout
// ─────────────────────────────────────────────
export const SidebarProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Auto-close when viewport reaches desktop width (lg = 1024px)
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const handle = (e) => {
      if (e.matches) setIsOpen(false);
    };
    mql.addEventListener("change", handle);
    return () => mql.removeEventListener("change", handle);
  }, []);

  return (
    <SidebarContext.Provider
      value={{
        isOpen,
        toggle: () => setIsOpen((p) => !p),
        close: () => setIsOpen(false),
      }}
      >
      {children}
    </SidebarContext.Provider>
  );
};

// ─────────────────────────────────────────────
// Nav items
// ─────────────────────────────────────────────
const NAV_ITEMS = [
  { to: "/admin/dashboard",            icon: MdDashboard,     labelKey: "dashboard" },
  { to: "/admin/dashboard/orders",     icon: RiOrderPlayFill, labelKey: "orders" },
  { to: "/admin/dashboard/products",   icon: MdFastfood,      labelKey: "products", badge: "New", badgeGreen: true },
  { to: "/admin/dashboard/categories", icon: BiCategory,      labelKey: "categories" },
  { to: "/admin/dashboard/users",      icon: MdPeople,        labelKey: "users" },
  { to: "/admin/dashboard/offers",     icon: MdLocalOffer,    labelKey: "offers" },
  { to: "/admin/dashboard/reviews",    icon: MdRateReview,    labelKey: "reviews" },
  { to: "/admin/dashboard/partner",    icon: MdBusiness,       labelKey: "partners", label: "Partner" },
  { to: "/admin/dashboard/rider",      icon: MdLocalShipping, labelKey: "riders",   label: "Rider" },
];

// ─────────────────────────────────────────────
// Sidebar component
// ─────────────────────────────────────────────
const Sidebar = () => {
  const { t } = useTranslation();
  const { isOpen, close } = useContext(SidebarContext);

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={close}
          aria-hidden="true"
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-full w-56 min-w-56
          bg-white border-r border-gray-100 flex flex-col
          transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:relative lg:translate-x-0 lg:z-auto
        `}
      >
        {/* Logo + close button */}
        <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-[#E63946] flex items-center justify-center shrink-0">
            <MdFastfood className="text-white text-base" />
          </div>
          <span className="text-[15px] font-semibold text-gray-800 font-poppins flex-1">
            {t("admin.sidebar.title")}
          </span>
          <Button
            onClick={close}
            className="lg:hidden p-1 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-all"
            aria-label="Close sidebar"
          >
            <MdClose className="text-lg" />
          </Button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-3">
          <ul className="space-y-0.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const label =
                item.label ??
                t(`admin.sidebar.${item.labelKey}`, {
                  defaultValue: item.labelKey,
                });
              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end
                    onClick={close}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium
                       transition-all duration-150 font-poppins
                       ${
                         isActive
                           ? "bg-orange-50 text-[#E63946]"
                           : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
                       }`
                    }
                  >
                    <Icon className="text-base shrink-0" />
                    <span className="flex-1">{label}</span>
                    {item.badge && (
                      <span
                        className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full text-white
                          ${item.badgeGreen ? "bg-green-700" : "bg-[#E63946]"}`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-gray-100">
          <Link to="/admin/dashboard/adminprofile" onClick={close}>
            <div className="flex items-center gap-2.5 px-2 py-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-all">
              <div className="w-7 h-7 rounded-full bg-orange-50 flex items-center justify-center text-[11px] font-semibold text-[#E63946] font-poppins shrink-0">
                AD
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-semibold text-gray-800 font-poppins truncate">
                  {t("admin.sidebar.admin")}
                </p>
                <p className="text-[10px] text-gray-400 font-poppins truncate">
                  {t("admin.sidebar.superAdmin")}
                </p>
              </div>
              <MdLogout className="text-sm text-gray-400 shrink-0" />
            </div>
          </Link>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
