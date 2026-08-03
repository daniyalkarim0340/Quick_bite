import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { api } from "../api/apiinstance";

// ─── Static data (flags, labels, symbols stay hardcoded — only rates change) ──
const SYMBOLS = { PKR: "Rs", USD: "$", EUR: "€", GBP: "£", AED: "AED" };
const LABELS = { PKR: "Pakistani Rupee", USD: "US Dollar", EUR: "Euro", GBP: "British Pound", AED: "UAE Dirham" };
const FLAGS = { PKR: "🇵🇰", USD: "🇺🇸", EUR: "🇪🇺", GBP: "🇬🇧", AED: "🇦🇪" };

// ─── In-memory rate cache (shared across hook instances) ──────────────────────
let memoryRates = null;
let memoryRatesFetchedAt = null;
const ONE_HOUR = 60 * 60 * 1000;

export const CURRENCIES = Object.keys(SYMBOLS).map((code) => ({
  code,
  label: LABELS[code],
  symbol: SYMBOLS[code],
  flag: FLAGS[code],
}));

// ─── Hook ─────────────────────────────────────────────────────────────────────
export const useCurrency = () => {
  const { user } = useAuth();
  const currency = user?.currency || user?.Currency || "PKR";

  const [rates, setRates] = useState(memoryRates || { PKR: 1 });

  useEffect(() => {
    // Use memory cache if still fresh
    if (memoryRates && Date.now() - memoryRatesFetchedAt < ONE_HOUR) {
      setRates(memoryRates);
      return;
    }
    // Fetch live rates from your backend
    api.get("/currency/rates")
      .then(({ data }) => {
        memoryRates = data.rates;
        memoryRatesFetchedAt = Date.now();
        setRates(data.rates);
      })
      .catch(() => {
        // Fallback to PKR only — prices still show in PKR
        console.warn("Could not fetch live rates. Falling back to PKR.");
      });
  }, []);

  const convert = (amountInPKR) => {
    if (!amountInPKR) return 0;
    const rate = rates[currency] ?? 1;
    return parseFloat((Number(amountInPKR) * rate).toFixed(2));
  };

  const format = (amountInPKR) => {
    if (amountInPKR === null || amountInPKR === undefined) return "-";
    const symbol = SYMBOLS[currency] || currency;
    return `${symbol} ${convert(amountInPKR).toFixed(2)}`;
  };

  return {
    format,                       // format(299) → "$ 1.08"
    convert,                      // convert(299) → 1.08
    currency,                     // "USD"
    symbol: SYMBOLS[currency],    // "$"
    rate: rates[currency] ?? 1,   // live rate
  };
};