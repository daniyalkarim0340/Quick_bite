// src/Components/admin/AdminShared.jsx

import { Loader2, Search, X } from "lucide-react";
import {
  Clock,
  CookingPot,
  Truck,
  CheckCircle2,
  XCircle,
  Banknote,
  CreditCard,
  Wifi,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import Button from "../Button";
import Autocomplete from "../../shared/Autocomplete";

const safeT = (t, key, fallback) => {
  if (typeof t !== "function") return fallback;
  // react-i18next supports `defaultValue`, but guard in case of older behavior.
  const translated = t(key, { defaultValue: fallback });
  return translated === key ? fallback : translated;
};

// ─────────────────────────────────────────────
// Shared Constants (with translation support)
// ─────────────────────────────────────────────
export const getStatusConfig = (t) => ({
  pending: {
    label: safeT(t, "admin.shared.status.pending", "Pending"),
    icon: Clock,
    classes: "bg-yellow-100 text-yellow-700",
  },
  preparing: {
    label: safeT(t, "admin.shared.status.preparing", "Preparing"),
    icon: CookingPot,
    classes: "bg-blue-100 text-blue-700",
  },
  out_for_delivery: {
    label: safeT(t, "admin.shared.status.out_for_delivery", "Out for Delivery"),
    icon: Truck,
    classes: "bg-purple-100 text-purple-700",
  },
  delivered: {
    label: safeT(t, "admin.shared.status.delivered", "Delivered"),
    icon: CheckCircle2,
    classes: "bg-green-100 text-green-700",
  },
  cancelled: {
    label: safeT(t, "admin.shared.status.cancelled", "Cancelled"),
    icon: XCircle,
    classes: "bg-red-100 text-red-600",
  },
});

export const getPaymentMethodConfig = (t) => ({
  cash_on_delivery: {
    label: safeT(t, "admin.shared.paymentCashOnDelivery", "Cash on Delivery"),
    icon: Banknote,
    classes: "bg-amber-100 text-amber-700",
  },
  card: {
    label: safeT(t, "admin.shared.paymentCard", "Card"),
    icon: CreditCard,
    classes: "bg-blue-100 text-blue-700",
  },
  online: {
    label: safeT(t, "admin.shared.paymentOnline", "Online"),
    icon: Wifi,
    classes: "bg-teal-100 text-teal-700",
  },
});

// Backward compatibility - keep old exports
export const STATUS_CONFIG = {
  pending: {
    label: "Pending",
    icon: Clock,
    classes: "bg-yellow-100 text-yellow-700",
  },
  preparing: {
    label: "Preparing",
    icon: CookingPot,
    classes: "bg-blue-100 text-blue-700",
  },
  out_for_delivery: {
    label: "Out for Delivery",
    icon: Truck,
    classes: "bg-purple-100 text-purple-700",
  },
  delivered: {
    label: "Delivered",
    icon: CheckCircle2,
    classes: "bg-green-100 text-green-700",
  },
  cancelled: {
    label: "Cancelled",
    icon: XCircle,
    classes: "bg-red-100 text-red-600",
  },
};

export const PAYMENT_METHOD_CONFIG = {
  cash_on_delivery: {
    label: "Cash on Delivery",
    icon: Banknote,
    classes: "bg-amber-100 text-amber-700",
  },
  card: {
    label: "Card",
    icon: CreditCard,
    classes: "bg-blue-100 text-blue-700",
  },
  online: { label: "Online", icon: Wifi, classes: "bg-teal-100 text-teal-700" },
};

// ─────────────────────────────────────────────
// StatCard
// ─────────────────────────────────────────────
export const StatCard = ({ icon, label, value, color }) => {
  const Icon = icon;
  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-gray-100 flex items-center gap-3 sm:gap-4">
      <div className={`p-2.5 sm:p-3 rounded-xl ${color} shrink-0`}>
        <Icon size={20} className="text-white" />
      </div>
      <div className="min-w-0">
        <p className="text-[10px] sm:text-xs text-gray-500 font-medium uppercase tracking-wide truncate">
          {label}
        </p>
        <p className="text-xl sm:text-2xl font-extrabold text-gray-800">
          {Number(value).toLocaleString()}
        </p>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// SearchBar
// ─────────────────────────────────────────────
export const SearchBar = ({
  value = "",
  onChange = () => {},
  onClear = () => {},
  onSelect,
  getSuggestions,
  renderItem,
  placeholder,
  t,
}) => {
  const defaultPlaceholder =
    placeholder ||
    (typeof t === "function" ? t("admin.shared.search") : "Search");
  const clearLabel =
    typeof t === "function" ? t("admin.shared.clearSearch") : "Clear search";

  return (
    <div className="relative group/search w-full">
      <Autocomplete
        value={value}
        onChange={onChange}
        onSelect={
          onSelect ||
          ((item) => onChange({ target: { value: item.label ?? item.name ?? "" } }))
        }
        getSuggestions={getSuggestions}
        placeholder={defaultPlaceholder}
        icon={Search}
        inputClassName="pr-12 bg-gray-50/50 hover:bg-white focus:bg-white"
        renderItem={renderItem}
      />
      {value && (
        <Button
          onClick={onClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-orange-500 transition-colors p-1.5 rounded-lg hover:bg-orange-50 z-10"
          aria-label={clearLabel}
        >
          <X size={15} />
        </Button>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────
// LoadingSpinner
// ─────────────────────────────────────────────
export const LoadingSpinner = ({ size = 40 }) => (
  <div className="flex justify-center items-center py-16 sm:py-20">
    <Loader2 className="animate-spin text-orange-500" size={size} />
  </div>
);

// ─────────────────────────────────────────────
// TableEmptyState
// ─────────────────────────────────────────────
export const TableEmptyState = ({ icon, message }) => {
  const Icon = icon;
  return (
    <div className="flex flex-col items-center justify-center py-16 sm:py-20 text-gray-400">
      <Icon size={40} className="mb-3 opacity-30" />
      <p className="font-medium text-sm sm:text-base">{message}</p>
    </div>
  );
};

// ─────────────────────────────────────────────
// ConfirmModal
// ─────────────────────────────────────────────
export const ConfirmModal = ({
  icon: Icon,
  iconBg = "bg-red-50",
  iconColor = "text-red-500",
  title,
  message,
  confirmLabel = "Confirm",
  confirmClass = "bg-red-500 hover:bg-red-600",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
  loading = false,
  zIndex = "z-50",
}) => (
  <div
    className={`fixed inset-0 ${zIndex} flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4`}
  >
    <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6">
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-xl ${iconBg} shrink-0`}>
          {Icon && <Icon size={20} className={iconColor} />}
        </div>
        <div className="min-w-0">
          <h3 className="text-lg font-bold text-gray-800">{title}</h3>
          {message && <p className="text-sm text-gray-500 mt-1">{message}</p>}
        </div>
      </div>

      <div className="mt-6 flex justify-end gap-3">
        <Button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 min-w-[100px] rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50"
        >
          {cancelLabel}
        </Button>
        <Button
          type="button"
          onClick={onConfirm}
          loading={loading}
          className={`px-4 py-2 min-w-[100px] rounded-xl text-sm font-semibold text-white shadow-lg ${confirmClass} disabled:opacity-60`}
        >
          {confirmLabel}
        </Button>
      </div>
    </div>
  </div>
);

// ─────────────────────────────────────────────
// ModalWrapper
// — slides up from bottom on mobile (sheet style)
// — centered dialog on sm+ screens
// ─────────────────────────────────────────────
export const ModalWrapper = ({ onClose, maxWidth = "max-w-xl", children }) => {
  const { t } = useTranslation();
  return (
    <div
      className="fixed inset-0 flex items-end sm:items-center justify-center
                 bg-gray-900/60 backdrop-blur-sm z-50 p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`
          bg-white w-full ${maxWidth}
          p-5 sm:p-8
          rounded-t-3xl sm:rounded-3xl
          shadow-2xl relative
          max-h-[92dvh] sm:max-h-[90vh]
          flex flex-col overflow-hidden
        `}
      >
        {/* Drag handle — mobile only */}
        <div className="sm:hidden w-10 h-1 rounded-full bg-gray-200 mx-auto mb-4 shrink-0" />

        <button
          onClick={onClose}
          aria-label={t("admin.shared.close")}
          style={{
            position: "absolute",
            top: "28px",
            insetInlineEnd: "unset",
            insetInlineStart: "unset",
            right: "16px",
            left: "auto",
          }}
          className="text-gray-400 hover:text-gray-600 transition-colors
                     w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
        >
          <X size={20} />
        </button>

        {children}
      </div>
    </div>
  );
};
// ─────────────────────────────────────────────
// StatusBadge
// ─────────────────────────────────────────────
export const StatusBadge = ({ status, t }) => {
  const base = STATUS_CONFIG[status] ?? {
    label: status?.replace(/_/g, " ") || "Unknown",
    icon: Clock,
    classes: "bg-gray-100 text-gray-600",
  };
  const label = t
    ? safeT(t, `admin.shared.status.${status}`, base.label)
    : base.label;
  const Icon = base.icon;
  return (
    <span
      className={`inline-flex items-center gap-1 text-[10px] sm:text-xs font-semibold
                  px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full capitalize ${base.classes}`}
    >
      <Icon size={10} />
      {label}
    </span>
  );
};

// ─────────────────────────────────────────────
// PaymentBadge
// ─────────────────────────────────────────────
export const PaymentBadge = ({ method, t }) => {
  const config = (t ? getPaymentMethodConfig(t) : PAYMENT_METHOD_CONFIG)[
    method
  ] ?? {
    label: method,
    icon: Banknote,
    classes: "bg-gray-100 text-gray-600",
  };
  const Icon = config.icon;
  return (
    <span
      className={`inline-flex items-center gap-1 text-[10px] sm:text-xs font-semibold
                  px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full ${config.classes}`}
    >
      <Icon size={10} />
      {config.label}
    </span>
  );
};
