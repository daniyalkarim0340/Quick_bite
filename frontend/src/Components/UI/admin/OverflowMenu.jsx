/**
 * OverflowMenu — Reusable 3-dot action menu for admin tables.
 *
 * Uses ReactDOM.createPortal to render the dropdown at document.body level,
 * which means it is NEVER clipped by overflow-hidden ancestors (e.g. table wrappers).
 *
 * Usage:
 *   <OverflowMenu
 *     actions={[
 *       { label: "View",   icon: Eye,    onClick: () => handleView(row),   color: "text-orange-500" },
 *       { label: "Edit",   icon: Pencil, onClick: () => handleEdit(row),   color: "text-blue-500"   },
 *       { label: "Delete", icon: Trash2, onClick: () => handleDelete(row), color: "text-red-500", danger: true },
 *     ]}
 *   />
 *
 * Props:
 *   actions  — Array: { label, icon?, onClick, color?, danger?, disabled?, separator? }
 *   align    — "right" (default) | "left"
 */

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { MoreVertical } from "lucide-react";

const OverflowMenu = ({ actions = [], align = "right" }) => {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, right: 0, left: 0 });
  const triggerRef = useRef(null);
  const menuRef = useRef(null);

  const openMenu = (e) => {
    e.stopPropagation();
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      const ESTIMATED_HEIGHT = actions.length * 42 + 12; // 42px per item + 12px padding
      const hasSpaceBelow = rect.bottom + ESTIMATED_HEIGHT < window.innerHeight;

      setCoords({
        top: hasSpaceBelow ? rect.bottom + 6 : rect.top - ESTIMATED_HEIGHT - 6,
        // for right-align: anchor to the right edge of the trigger
        right: window.innerWidth - rect.right,
        // for left-align: anchor to the left edge of the trigger
        left: rect.left,
      });
    }
    setOpen((prev) => !prev);
  };

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handler = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open]);

  // Close on scroll so it doesn't float away from the trigger
  useEffect(() => {
    if (!open) return;
    const handler = () => setOpen(false);
    window.addEventListener("scroll", handler, true);
    return () => window.removeEventListener("scroll", handler, true);
  }, [open]);

  const portalStyle =
    align === "left"
      ? { position: "fixed", top: coords.top, left: coords.left, zIndex: 9999 }
      : { position: "fixed", top: coords.top, right: coords.right, zIndex: 9999 };

  return (
    <>
      {/* Trigger — the ⋮ button */}
      <button
        ref={triggerRef}
        type="button"
        onClick={openMenu}
        aria-label="Actions menu"
        aria-expanded={open}
        aria-haspopup="true"
        className={`
          p-2 rounded-lg transition-all duration-150 focus:outline-none
          ${open
            ? "bg-orange-100 text-orange-600"
            : "text-gray-400 hover:text-gray-700 hover:bg-gray-100"}
        `}
      >
        <MoreVertical size={18} />
      </button>

      {/* Portal — rendered outside every overflow-hidden container */}
      {open &&
        createPortal(
          <>
            <style>{`
              @keyframes overflowFadeIn {
                from { opacity: 0; transform: scale(0.95) translateY(-4px); }
                to   { opacity: 1; transform: scale(1)   translateY(0);     }
              }
            `}</style>

            <div
              ref={menuRef}
              role="menu"
              style={{ ...portalStyle, animation: "overflowFadeIn 120ms ease-out" }}
              className="bg-white border border-gray-100 rounded-xl shadow-xl shadow-black/10 min-w-[160px] py-1.5"
            >
              {actions.map((action, idx) => {
                const Icon = action.icon;
                return (
                  <button
                    key={idx}
                    type="button"
                    role="menuitem"
                    disabled={action.disabled}
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpen(false);
                      action.onClick?.();
                    }}
                    className={`
                      w-full flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium
                      transition-colors duration-100 text-left
                      ${action.disabled
                        ? "opacity-40 cursor-not-allowed text-gray-400"
                        : action.danger
                          ? "text-red-500 hover:bg-red-50"
                          : `${action.color ?? "text-gray-700"} hover:bg-gray-50`
                      }
                      ${idx > 0 && action.separator ? "border-t border-gray-100 mt-1 pt-1" : ""}
                    `}
                  >
                    {Icon && <Icon size={15} />}
                    {action.label}
                  </button>
                );
              })}
            </div>
          </>,
          document.body
        )}
    </>
  );
};

export default OverflowMenu;
