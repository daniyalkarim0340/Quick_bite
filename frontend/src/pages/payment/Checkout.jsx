import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { CreditCard, Banknote, MapPin, ChevronRight, Mail, Phone, Globe } from "lucide-react";
import { api } from "../../api/apiinstance";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import PaymentForm from "../../Components/UI/payment/PaymentForm";
import { ADMINORDER_PAGE_API } from "../../api/adminapis/adminOrderapi";
import Input from "../../Components/UI/Input";
import {
  DELIVERY_ADDRESS_STORAGE_KEY,
  CodSuccessScreen,
  CartSummary,
  CheckoutSectionCard,
  PaymentMethodCard,
} from "../pagescomponents/payment/Checkout";

// Import your location API functions
import { getCountries, getCitiesByCountry } from "../../api/locationApi";

const stripePublishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
const stripePromise = stripePublishableKey ? loadStripe(stripePublishableKey) : null;

const CheckoutPage = () => {
  const { t } = useTranslation();
  const { items, totals, formatPrice, clearCart } = useCart();
  const navigate = useNavigate();

  // Location States
  const [countries, setCountries] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedCountryIso, setSelectedCountryIso] = useState("");
  const [selectedCountryName, setSelectedCountryName] = useState("");
  const [phoneCode, setPhoneCode] = useState("");
  const [loadingCities, setLoadingCities] = useState(false);

  const [address, setAddress] = useState(() => {
    try {
      const saved = localStorage.getItem(DELIVERY_ADDRESS_STORAGE_KEY);
      if (!saved) return { street: "", city: "", phone: "", email: "", country: "" };
      const p = JSON.parse(saved);
      return {
        street: p?.street || "",
        city: p?.city || "",
        phone: p?.phone || "",
        email: p?.email || "",
        country: p?.country || "",
      };
    } catch {
      return { street: "", city: "", phone: "", email: "", country: "" };
    }
  });

  // Load Countries on Mount
  useEffect(() => {
    const fetchCountriesList = async () => {
      try {
        const data = await getCountries();
        setCountries(data);
      } catch (err) {
        console.error("Failed to load country list:", err);
      }
    };
    fetchCountriesList();
  }, []);

  useEffect(() => {
    try { localStorage.setItem(DELIVERY_ADDRESS_STORAGE_KEY, JSON.stringify(address)); } catch {
      // localStorage may be unavailable
    }
  }, [address]);

  const updateField = (field, value) => setAddress((prev) => ({ ...prev, [field]: value }));

  // Handle Country Selection
  const handleCountryChange = async (e) => {
    const iso2 = e.target.value;
    setSelectedCountryIso(iso2);

    const selectedCountryObj = countries.find((c) => c.iso2 === iso2);
    if (selectedCountryObj) {
      setSelectedCountryName(selectedCountryObj.name);
      updateField("country", selectedCountryObj.name);
      setPhoneCode(selectedCountryObj.phoneCode ? `+${selectedCountryObj.phoneCode}` : "");
    } else {
      setSelectedCountryName("");
      updateField("country", "");
      setPhoneCode("");
    }

    updateField("city", "");
    setCities([]);

    if (!iso2) return;

    setLoadingCities(true);
    try {
      const cityList = await getCitiesByCountry(iso2);
      setCities(cityList);
    } catch (err) {
      console.error("Failed to load cities:", err);
    } finally {
      setLoadingCities(false);
    }
  };

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [clientSecret, setClientSecret] = useState(null);
  const [order, setOrder] = useState(null);
  const [paymentMeta, setPaymentMeta] = useState({ amount: null, currency: "PKR" });
  const [resolvedTotal] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [codSuccess, setCodSuccess] = useState(false);
  const [trackingId, setTrackingId] = useState(null);

  useEffect(() => {
    if (!codSuccess && items.length === 0) navigate("/");
  }, [items, codSuccess, navigate]);

  const switchMethod = (method) => {
    setPaymentMethod(method);
    setClientSecret(null);
    setOrder(null);
    setError(null);
  };

  const validate = () => {
    if (!address.street.trim() || !address.city.trim() || !address.phone.trim() || !address.country.trim()) {
      toast.error(t("cart.myBasket.enterAddress") || "Please fill in your delivery address, country, and city.");
      return false;
    }
    if (!address.email.trim() || !/\S+@\S+\.\S+/.test(address.email)) {
      toast.error("Please enter a valid email address.");
      return false;
    }
    const invalidItem = items.find((i) => !i.productId);
    if (invalidItem) { toast.error(t("cart.myBasket.missingProductId")); return false; }
    return true;
  };

  const buildOrderData = (method) => {
    const fullPhone = phoneCode ? `${phoneCode} ${address.phone.trim()}` : address.phone.trim();
    return {
      items: items.map((item) => ({
        product: item.productId,
        quantity: item.qty,
        size: item.optionLabel || t("cart.myBasket.standard"),
        offerId: item.offerId || null,
      })),
      deliveryAddress: {
        country: address.country.trim(),
        street: address.street.trim(),
        city: address.city.trim(),
        phone: fullPhone,
        email: address.email.trim(),
      },
      paymentMethod: method,
    };
  };

  const handleCOD = async () => {
    if (!validate()) return;
    setIsProcessing(true);
    setError(null);
    try {
      const res = await ADMINORDER_PAGE_API.createOrder(buildOrderData("cash_on_delivery"));
      const createdOrder = res?.data?.order;
      if (!createdOrder?._id) throw new Error(t("cart.myBasket.orderNotCreated"));
      clearCart();
      setTrackingId(createdOrder.trackingId || null);
      setCodSuccess(true);
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || t("cart.myBasket.checkoutFailed"));
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCardSetup = async () => {
    if (!validate()) return;
    if (!stripePublishableKey) { setError(t("payment.stripeNotConfigured")); return; }
    setIsProcessing(true);
    setError(null);
    try {
      const res = await ADMINORDER_PAGE_API.createOrder(buildOrderData("card"));
      const createdOrder = res?.data?.order;
      if (!createdOrder?._id) throw new Error(t("cart.myBasket.orderNotCreated"));
      setOrder(createdOrder);

      const { data } = await api.post(`/payment/process`, { orderId: createdOrder._id });
      if (!data?.clientSecret) throw new Error(t("payment.setupFailed"));
      setClientSecret(data.clientSecret);
      setPaymentMeta({ amount: data?.amount ?? null, currency: data?.currency || "PKR" });
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || t("payment.loadFailed"));
    } finally {
      setIsProcessing(false);
    }
  };

  if (codSuccess) return <CodSuccessScreen trackingId={trackingId} />;

  const stripeReady = paymentMethod === "card" && !!clientSecret;

  return (
    <div className="min-h-screen bg-[#FAFAFA] py-8 px-4 font-['Poppins']">
      <div className="max-w-5xl mx-auto space-y-6">
        <div>
          <h1 className="text-[28px] font-semibold text-[#1F2937]">Checkout</h1>
          <p className="text-gray-500 text-sm mt-1">
            Review your order, enter delivery details, and choose how to pay.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-6">
           <CheckoutSectionCard title="Delivery Details" icon={<MapPin size={18} className="text-[#2A9D8F]" />}>
  <div className="space-y-4">
    {/* Street Address */}
    <Input
      label="Street Address"
      value={address.street}
      onChange={(e) => updateField("street", e.target.value)}
      placeholder="Enter street address"
      icon={MapPin}
    />

    {/* Country and City Selection Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {/* Country Select */}
      <div className="flex flex-col space-y-1.5">
        <label className="text-xs font-semibold text-gray-700 flex items-center gap-1.5">
          <Globe size={14} className="text-gray-400" />
          Country
        </label>
        <div className="relative">
          <select
            value={selectedCountryIso}
            onChange={handleCountryChange}
            className="w-full px-4 py-3.5 bg-[#FAFAFA] border border-gray-200 rounded-[14px] text-sm font-medium text-gray-800 focus:outline-none focus:border-[#2A9D8F] focus:bg-white transition-all appearance-none cursor-pointer"
          >
            <option value="">Select Country</option>
            {countries.map((c) => (
              <option key={c.iso2} value={c.iso2}>
                {c.name}
              </option>
            ))}
          </select>
          {/* Custom Dropdown Chevron */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>

      {/* City Select */}
      <div className="flex flex-col space-y-1.5">
        <label className="text-xs font-semibold text-gray-700 flex items-center gap-1.5">
          <MapPin size={14} className="text-gray-400" />
          City
        </label>
        <div className="relative">
          <select
            value={address.city}
            onChange={(e) => updateField("city", e.target.value)}
            disabled={!selectedCountryIso || loadingCities}
            className="w-full px-4 py-3.5 bg-[#FAFAFA] border border-gray-200 rounded-[14px] text-sm font-medium text-gray-800 focus:outline-none focus:border-[#2A9D8F] focus:bg-white transition-all appearance-none cursor-pointer disabled:bg-gray-100 disabled:cursor-not-allowed"
          >
            <option value="">
              {loadingCities ? "Loading cities..." : "Select City"}
            </option>
            {cities.map((cityName, idx) => (
              <option key={`${cityName}-${idx}`} value={cityName}>
                {cityName}
              </option>
            ))}
          </select>
          {/* Custom Dropdown Chevron */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>
    </div>

    {/* Phone & Email Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {/* Phone Input with Dial Code */}
      <div className="flex flex-col space-y-1.5">
        <label className="text-xs font-semibold text-gray-700 flex items-center gap-1.5">
          <Phone size={14} className="text-gray-400" />
          Phone Number
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            readOnly
            placeholder="+00"
            value={phoneCode}
            className="w-16 px-2 py-3.5 bg-gray-100 border border-gray-200 rounded-[14px] text-xs font-semibold text-center text-gray-600 focus:outline-none shrink-0"
          />
          <input
            type="tel"
            placeholder="3001234567"
            value={address.phone}
            onChange={(e) => updateField("phone", e.target.value.replace(/\D/g, ""))}
            className="w-full px-4 py-3.5 bg-[#FAFAFA] border border-gray-200 rounded-[14px] text-sm font-medium text-gray-800 focus:outline-none focus:border-[#2A9D8F] focus:bg-white transition-all"
          />
        </div>
      </div>

      {/* Email Input */}
      <Input
        label="Email"
        value={address.email}
        onChange={(e) => updateField("email", e.target.value)}
        placeholder="you@example.com"
        type="email"
        icon={Mail}
      />
    </div>
  </div>
</CheckoutSectionCard>

            <CheckoutSectionCard title="Payment Method" icon={<CreditCard size={18} className="text-[#2A9D8F]" />}>
              <div className="grid grid-cols-2 gap-3">
                <PaymentMethodCard selected={paymentMethod === "card"} onClick={() => switchMethod("card")}
                  icon={<CreditCard size={22} />} label="Pay by Card" sub="Visa, Mastercard" />
                <PaymentMethodCard selected={paymentMethod === "cod"} onClick={() => switchMethod("cod")}
                  icon={<Banknote size={22} />} label="Cash on Delivery" sub="Pay when delivered" />
              </div>

              {paymentMethod === "cod" && (
                <div className="mt-3 flex items-start gap-2 bg-orange-50 border border-orange-100 rounded-xl px-4 py-3">
                  <Banknote size={16} className="text-orange-500 mt-0.5 shrink-0" />
                  <p className="text-[13px] text-orange-700">
                    Have cash ready when your rider arrives. Your order is confirmed immediately.
                  </p>
                </div>
              )}
              {paymentMethod === "card" && !clientSecret && (
                <div className="mt-3 flex items-start gap-2 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">
                  <CreditCard size={16} className="text-blue-500 mt-0.5 shrink-0" />
                  <p className="text-[13px] text-blue-700">
                    Click "Continue to Payment" — your card details are entered securely via Stripe.
                  </p>
                </div>
              )}
            </CheckoutSectionCard>

            {stripeReady && (
              <CheckoutSectionCard title="Card Details" icon={
                <svg className="w-[18px] h-[18px] text-[#2A9D8F]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              }>
                <p className="text-xs text-gray-400 mb-4">{t("payment.securedByStripe") || "Secured by Stripe"}</p>
                <Elements stripe={stripePromise} options={{ clientSecret }}>
                  <PaymentForm
                    totalAmount={order?.totalAmount}
                    paymentAmount={resolvedTotal ?? paymentMeta.amount}
                    paymentCurrency={paymentMeta.currency}
                    clientSecret={clientSecret}
                    orderId={order?._id}
                    trackingId={order?.trackingId}
                  />
                </Elements>
                <p className="text-center text-xs text-gray-400 mt-4">
                  {t("payment.poweredBy") || "Powered by"}{" "}
                  <span className="font-semibold text-gray-500">Stripe</span>
                </p>
              </CheckoutSectionCard>
            )}

            {error && (
              <div className="rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600">{error}</div>
            )}

            {!stripeReady && (
              <button
                onClick={paymentMethod === "cod" ? handleCOD : handleCardSetup}
                disabled={isProcessing}
                className={`w-full py-4 rounded-xl font-bold text-[18px] flex items-center justify-center gap-3 transition-all ${
                  isProcessing ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-[#2A9D8F] text-white hover:bg-[#1F7C6F]"
                }`}
              >
                {isProcessing ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    {paymentMethod === "cod" ? "Place Order" : "Continue to Payment"}
                    <ChevronRight size={20} />
                  </>
                )}
              </button>
            )}
          </div>

          <div className="lg:sticky lg:top-8">
            <CartSummary items={items} totals={totals} formatPrice={formatPrice} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
