import { useState, useRef, useEffect } from "react";
import { MdNotifications, MdPerson, MdMenu } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { useSidebarToggle } from "./Sidebar";
import LanguageSwitcher from "../../LanguageSwitcher";
import Button from "../../Button";
import { useAdminSocket } from "../../../../context/AdminSocketContext";

const Topbar = () => {
  const { toggle } = useSidebarToggle();
  const { notifications, clear } = useAdminSocket();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const notificationsRef = useRef(null);
  const unread = notifications.length;

  // ── Close notifications dropdown when clicking outside ──────────────────
  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e) => {
      if (notificationsRef.current && !notificationsRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <header className="h-14 bg-white border-b border-gray-100 flex items-center px-4 sm:px-5 gap-3 flex-shrink-0">
      <Button
        onClick={toggle}
        className="lg:hidden w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center
                   text-gray-500 hover:bg-gray-50 transition-all flex-shrink-0"
        aria-label="Open navigation"
      >
        <MdMenu className="text-lg" />
      </Button>

      <div className="ml-auto flex items-center gap-2 relative">
        <div ref={notificationsRef} className="relative">
          <Button
            onClick={() => setOpen((v) => !v)}
            className="relative w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center
                       text-gray-500 hover:bg-gray-50 transition-all"
            aria-label="Notifications"
          >
            <MdNotifications className="text-base" />
            {unread > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#E63946] text-white text-[10px] font-bold flex items-center justify-center">
                {unread > 9 ? "9+" : unread}
              </span>
            )}
          </Button>

          {open && (
            <div className="absolute right-0 top-10 w-72 bg-white border border-gray-100 rounded-xl shadow-lg z-50 overflow-hidden">
              <div className="flex items-center justify-between px-3 py-2 border-b border-gray-50">
                <span className="text-xs font-semibold text-gray-700">Notifications</span>
                {unread > 0 && (
                  <button type="button" onClick={clear} className="text-[10px] text-orange-500 hover:underline">
                    Clear all
                  </button>
                )}
              </div>
              <ul className="max-h-64 overflow-y-auto">
                {notifications.length === 0 ? (
                  <li className="px-3 py-6 text-center text-xs text-gray-400">No new notifications</li>
                ) : (
                  notifications.map((n) => (
                    <li key={n.id} className="px-3 py-2.5 border-b border-gray-50 last:border-0">
                      <p className="text-xs font-medium text-gray-800">{n.title}</p>
                      <p className="text-[11px] text-gray-400">{n.body}</p>
                    </li>
                  ))
                )}
              </ul>
            </div>
          )}
        </div>

        <Button
          onClick={() => navigate("/admin/dashboard/adminprofile")}
          className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center
                     text-gray-500 hover:bg-gray-50 transition-all"
          aria-label="Profile"
        >
          <MdPerson className="text-base" />
        </Button>
      </div>
    </header>
  );
};

export default Topbar;
