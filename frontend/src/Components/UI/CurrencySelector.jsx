import React, { useState } from "react";
import { LuCheck, LuLoader, LuChevronDown, LuCoins } from "react-icons/lu";
import { MdErrorOutline } from "react-icons/md";
import { useAuth } from "../../context/AuthContext";
import { currencyApi } from "../../api/currencyApi";
import { CURRENCIES } from "../../hooks/USECURRENCY.JS";
import { useTranslation } from "react-i18next";
import Button from "./Button";

const CurrencySelector = () => {
  const { t } = useTranslation();
  const { user, setUser } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const currentCurrency = user?.currency || user?.Currency || "PKR";
  const selected = CURRENCIES.find((c) => c.code === currentCurrency);

  const handleSelect = async (currency) => {
    if (currency.code === currentCurrency) {
      setIsOpen(false);
      return;
    }
    setLoading(true);
    setSuccess(false);
    setError(null);
    try {
      await currencyApi.setCurrency(currency.code);
      setUser({ ...user, currency: currency.code });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2000);
    } catch (err) {
      setError(t("profile.currency.error"));
      console.error(err);
    } finally {
      setLoading(false);
      setIsOpen(false);
    }
  };

  return (
    <div className="max-w-md w-full space-y-3">
      {/* ── Header ─────────────────────────────────────── */}
      <div className="flex items-center gap-3 px-6 py-5 bg-white rounded-3xl border border-gray-100">
        <div className="w-9 h-9 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
          <LuCoins size={17} className="text-[#E63946]" />
        </div>
        <div>
          <p className="text-sm font-black text-gray-900">{t("profile.currency.title")}</p>
          <p className="text-xs text-gray-400 mt-0.5">
            {t("profile.currency.subtitle")}
          </p>
        </div>
      </div>

      {/* ── Selector Card ───────────────────────────────── */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 space-y-4">
        {/* Error */}
        {error && (
          <div className="flex items-center gap-2 text-red-500 text-sm font-bold">
            <MdErrorOutline size={16} />
            {error}
          </div>
        )}

        {/* Dropdown trigger */}
        <div className="relative">
          <Button
            onClick={() => setIsOpen(!isOpen)}
            disabled={loading}
            className="w-full flex items-center justify-between px-4 py-3.5 border border-gray-100 bg-gray-50 rounded-2xl hover:border-orange-200 transition-colors disabled:opacity-50"
          >
            <div className="flex items-center gap-3">
              <span className="text-xl">{selected?.flag}</span>
              <div className="text-left">
                <p className="text-sm font-black text-gray-900">{selected?.code}</p>
                <p className="text-xs text-gray-400">{selected?.label}</p>
              </div>
            </div>
            {loading ? (
              <LuLoader size={16} className="animate-spin text-gray-400" />
            ) : (
              <LuChevronDown
                size={16}
                className={`text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
              />
            )}
          </Button>

          {/* Dropdown list */}
          {isOpen && (
            <div className="absolute z-10 w-full bg-white border border-gray-100 mt-2 rounded-2xl shadow-lg max-h-60 overflow-y-auto">
              {CURRENCIES.map((currency) => {
                const isSelected = currency.code === currentCurrency;
                return (
                  <Button
                    key={currency.code}
                    onClick={() => handleSelect(currency)}
                    className={`w-full flex items-center justify-between px-4 py-3 hover:bg-orange-50 transition-colors first:rounded-t-2xl last:rounded-b-2xl ${
                      isSelected ? "bg-orange-50" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{currency.flag}</span>
                      <div className="text-left">
                        <p className="text-sm font-black text-gray-900">
                          {currency.code}
                        </p>
                        <p className="text-xs text-gray-400">{currency.label}</p>
                      </div>
                    </div>
                    {isSelected && (
                      <LuCheck size={15} className="text-[#E63946]" />
                    )}
                  </Button>
                );
              })}
            </div>
          )}
        </div>

        {/* Success */}
        {success && (
          <p className="text-green-500 text-sm font-bold">
            {t("profile.currency.success")}
          </p>
        )}
      </div>

      <p className="text-[11px] text-gray-400 font-medium px-1">
        {t("profile.currency.footerNote")}
      </p>
    </div>
  );
};

export default CurrencySelector;
