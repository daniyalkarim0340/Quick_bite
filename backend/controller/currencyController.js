// import { User } from "../models/users.js";
// import AsyncHandler from "express-async-handler";
// import { CustomError } from "../handlers/CustomError.js"
// const VALID_CURRENCIES = ["PKR", "USD", "EUR", "GBP", "AED"];

// // ─── GET /api/currency ────────────────────────────────────────────────────────
// // Returns the current user's selected currency
// export const getCurrency = AsyncHandler(async (req, res) => {
//     const user = await User.findById(req.user._id).select("Currency");

//     if (!user) {
//         throw new CustomError(404, "User not found");
//     }
//     return res.status(200).json({
//         currency: user.Currency || "PKR",
//     });

// });

// // ─── PATCH /api/currency ──────────────────────────────────────────────────────
// // Updates the current user's currency
// export const setCurrency = AsyncHandler(async (req, res) => {
//     const { currency } = req.body;

//     if (!currency) {
//         throw new CustomError(400, "Currency is required");
//     }

//     if (!VALID_CURRENCIES.includes(currency)) {
//         throw new CustomError(400, `Invalid currency. Allowed values: ${VALID_CURRENCIES.join(", ")}`);
//     }

//     const user = await User.findByIdAndUpdate(
//         req.user._id,
//         { Currency: currency },
//         { new: true }
//     ).select("name email Currency");

//     if (!user) {
//         throw new CustomError(404, "User not found");
//     }

//     return res.status(200).json({
//         message: "Currency updated successfully",
//         currency: user.Currency,
//         user,
//     });
// });


import { User } from "../models/users.js";
import AsyncHandler from "express-async-handler";
import { CustomError } from "../handlers/CustomError.js";
import axios from "axios";

const VALID_CURRENCIES = ["PKR", "USD", "EUR", "GBP", "AED"];

// ─── Cache (avoid hitting API every request) ──────────────────────────────────
let cachedRates = null;
let lastFetched = null;
const ONE_HOUR = 60 * 60 * 1000;

const fetchLiveRates = async () => {
  if (cachedRates && Date.now() - lastFetched < ONE_HOUR) {
    return cachedRates; // return cached if still fresh
  }
  const API_KEY = process.env.EXCHANGE_RATE_API_KEY;
  const { data } = await axios.get(
    `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/PKR`
  );
  cachedRates = data.conversion_rates;
  lastFetched = Date.now();
  return cachedRates;
};

// ─── GET /api/currency/rates ──────────────────────────────────────────────────
// Returns live rates for frontend display (no auth needed)
export const getRates = AsyncHandler(async (req, res) => {
  const rates = await fetchLiveRates();

  // Only return the currencies your app supports
  const filtered = {};
  VALID_CURRENCIES.forEach((c) => {
    if (rates[c]) filtered[c] = rates[c];
  });

  return res.status(200).json({ base: "PKR", rates: filtered });
});

// ─── GET /api/currency ────────────────────────────────────────────────────────
// Returns the current user's selected currency (unchanged)
export const getCurrency = AsyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select("Currency");
  if (!user) throw new CustomError(404, "User not found");
  return res.status(200).json({ currency: user.Currency || "PKR" });
});

// ─── PATCH /api/currency ──────────────────────────────────────────────────────
// Updates the current user's currency (unchanged)
export const setCurrency = AsyncHandler(async (req, res) => {
  const { currency } = req.body;
  if (!currency) throw new CustomError(400, "Currency is required");
  if (!VALID_CURRENCIES.includes(currency)) {
    throw new CustomError(400, `Invalid currency. Allowed: ${VALID_CURRENCIES.join(", ")}`);
  }

  const user = await User.findByIdAndUpdate(
    req.user._id,
    { Currency: currency },
    { new: true }
  ).select("name email Currency");

  if (!user) throw new CustomError(404, "User not found");

  return res.status(200).json({
    message: "Currency updated successfully",
    currency: user.Currency,
    user,
  });
});

// ─── Used internally by order/payment controllers ─────────────────────────────
export const convertFromPKR = async (amountInPKR, toCurrency) => {
  if (toCurrency === "PKR") return amountInPKR;
  const rates = await fetchLiveRates();
  const rate = rates[toCurrency];
  if (!rate) throw new CustomError(400, `Unsupported currency: ${toCurrency}`);
  return parseFloat((amountInPKR * rate).toFixed(2));
};