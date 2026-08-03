// ─────────────────────────────────────────────
// EditOrderModal.jsx
// Props: orderId, onClose, onSuccess, t
// ─────────────────────────────────────────────
import { useEffect, useState } from "react";
import {
  Loader2, Pencil, MapPin, Phone, Globe,
  CreditCard, ClipboardList, CheckCircle2,
} from "lucide-react";
import { ModalWrapper, STATUS_CONFIG } from "../Adminshared";
import Button from "../../Button";
import { ADMINORDER_PAGE_API } from "../../../../api/adminapis/adminOrderapi";
import { EditOrderModalSkeleton } from "../../../reactkeleton";
import {
  FieldLabel, FieldSelect,
  PaymentMethodOptions, PaidToggle,
} from "../Modalhelpers";
import Input from "../../Input";
import TextEditor from "../../../textEditor";
import { AddressFieldset } from "../AddressFieldset";

// Location APIs
import { getCountries, getCitiesByCountry } from "../../../../api/locationApi";

export const EditOrderModal = ({ orderId, onClose, onSuccess, t }) => {
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState("pending");
  const [isPaid, setIsPaid] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("cash_on_delivery");
  const [street, setStreet] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [description, setDescription] = useState("");

  // Location States
  const [countries, setCountries] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedCountryIso, setSelectedCountryIso] = useState("");
  const [phoneCode, setPhoneCode] = useState("");
  const [loadingCities, setLoadingCities] = useState(false);

  // Fetch initial order data and list of countries
  useEffect(() => {
    (async () => {
      try {
        const [orderRes, countriesList] = await Promise.all([
          ADMINORDER_PAGE_API.getOrderById(orderId),
          getCountries(),
        ]);

        const o = orderRes?.data?.data;
        const availableCountries = countriesList || [];
        setCountries(availableCountries);

        if (!o) return;

        setStatus(o.status || "pending");
        setIsPaid(o.isPaid ?? false);
        setPaymentMethod(o.paymentMethod || "cash_on_delivery");

        const delAddr = o.deliveryAddress || {};
        setStreet(delAddr.street || "");
        setCountry(delAddr.country || "");
        setCity(delAddr.city || "");
        setPhone(delAddr.phone || "");
        setDescription(o.description || "");

        // Pre-select country ISO & phone dial code if country exists on order
        if (delAddr.country) {
          const matchedCountry = availableCountries.find(
            (c) => c.name.toLowerCase() === delAddr.country.toLowerCase()
          );

          if (matchedCountry) {
            setSelectedCountryIso(matchedCountry.iso2);
            setPhoneCode(matchedCountry.phoneCode ? `+${matchedCountry.phoneCode}` : "");

            // Pre-fetch cities for the saved country
            setLoadingCities(true);
            try {
              const fetchedCities = await getCitiesByCountry(matchedCountry.iso2);
              setCities(fetchedCities || []);
            } catch (err) {
              console.error("Failed to load cities for order:", err);
            } finally {
              setLoadingCities(false);
            }
          }
        }
      } catch (err) {
        console.error("EditOrderModal setup error:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, [orderId]);

  // Handle Country selection changes
  const handleCountryChange = async (e) => {
    const iso2 = e.target.value;
    setSelectedCountryIso(iso2);

    const selectedObj = countries.find((c) => c.iso2 === iso2);
    if (selectedObj) {
      setCountry(selectedObj.name);
      setPhoneCode(selectedObj.phoneCode ? `+${selectedObj.phoneCode}` : "");
    } else {
      setCountry("");
      setPhoneCode("");
    }

    setCity("");
    setCities([]);

    if (!iso2) return;

    setLoadingCities(true);
    try {
      const cityList = await getCitiesByCountry(iso2);
      setCities(cityList || []);
    } catch (err) {
      console.error("Failed to fetch cities:", err);
    } finally {
      setLoadingCities(false);
    }
  };

  const handleSubmit = async () => {
    try {
      setSubmitting(true);
      await ADMINORDER_PAGE_API.updateOrder(orderId, {
        status,
        isPaid,
        paymentMethod,
        deliveryAddress: {
          country: String(country).trim(),
          street: String(street).trim(),
          city: String(city).trim(),
          phone: String(phone).trim(),
        },
        description: String(description).trim(),
      });
      onSuccess?.();
      onClose();
    } catch (err) {
      alert(err.response?.data?.message || t("admin.orders.failedUpdate", "Failed to update order."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ModalWrapper onClose={onClose} maxWidth="max-w-2xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 shrink-0">
        <div className="bg-blue-50 p-2 rounded-xl"><Pencil size={20} className="text-blue-500" /></div>
        <div>
          <h2 className="text-xl font-bold text-gray-800">{t("admin.orders.editOrder", "Edit Order")}</h2>
          <p className="text-sm text-gray-400">{t("admin.orders.editOrderSubtitle", "Update status, payment, address and more")}</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-5 pr-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {loading ? (
          <EditOrderModalSkeleton />
        ) : (
          <>
            {/* Status */}
            <div className="bg-gray-50 rounded-2xl p-4 space-y-4">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle2 size={15} className="text-blue-400" />
                <FieldLabel>{t("admin.orders.orderStatus", "Order Status")}</FieldLabel>
              </div>
              <div className="flex flex-wrap gap-2">
                {Object.entries(STATUS_CONFIG).map(([value, config]) => (
                  <button key={value} type="button" onClick={() => setStatus(value)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${status === value
                      ? `${config.classes} border-transparent shadow-sm`
                      : "border-gray-200 text-gray-500 hover:bg-white"
                      }`}>
                    {config.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Payment */}
            <div className="bg-gray-50 rounded-2xl p-4 space-y-3">
              <div className="flex items-center gap-2 mb-1">
                <CreditCard size={15} className="text-blue-400" />
                <FieldLabel>{t("admin.orders.payment", "Payment")}</FieldLabel>
              </div>
              <div>
                <FieldLabel>{t("admin.orders.paymentStatus", "Payment Status")}</FieldLabel>
                <PaidToggle value={isPaid} onChange={setIsPaid} t={t} />
              </div>
              <div>
                <FieldSelect label={t("admin.orders.method", "Payment Method")}
                  value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                  <PaymentMethodOptions />
                </FieldSelect>
              </div>
            </div>

            {/* Description */}
            <div className="bg-gray-50 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <ClipboardList size={15} className="text-orange-400" />
                <FieldLabel>{t("description", "Order Description")}</FieldLabel>
              </div>

              <TextEditor
                value={description}
                onChange={setDescription}
              />
            </div>

            {/* Delivery Address */}
            <div className="bg-gray-50 rounded-2xl p-4 space-y-3">
              <div className="flex items-center gap-2 mb-1">
                <MapPin size={15} className="text-blue-400" />
                <FieldLabel>{t("admin.orders.deliveryAddress", "Delivery Address")}</FieldLabel>
              </div>

              <Input
                label={t("admin.orders.street", "Street")}
                placeholder="e.g. 12-B, Block 5"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
              />

              {/* Country and City Dropdowns */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Country Selection */}
                <div className="flex flex-col space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700 flex items-center gap-1.5">
                    <Globe size={14} className="text-gray-400" />
                    {t("admin.orders.country", "Country")}
                  </label>
                  <div className="relative">
                    <select
                      value={selectedCountryIso}
                      onChange={handleCountryChange}
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 focus:outline-none focus:border-blue-500 transition-all appearance-none cursor-pointer"
                    >
                      <option value="">{t("admin.orders.selectCountry", "Select Country")}</option>
                      {countries.map((c) => (
                        <option key={c.iso2} value={c.iso2}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* City Selection */}
                <div className="flex flex-col space-y-1.5">
                  <label className="text-xs font-semibold text-gray-700 flex items-center gap-1.5">
                    <MapPin size={14} className="text-gray-400" />
                    {t("admin.orders.city", "City")}
                  </label>
                  <div className="relative">
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      disabled={!selectedCountryIso || loadingCities}
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 focus:outline-none focus:border-blue-500 transition-all appearance-none cursor-pointer disabled:bg-gray-100 disabled:cursor-not-allowed"
                    >
                      <option value="">
                        {loadingCities
                          ? t("admin.orders.loadingCities", "Loading cities...")
                          : t("admin.orders.selectCity", "Select City")}
                      </option>
                      {cities.map((cityName, idx) => (
                        <option key={`${cityName}-${idx}`} value={cityName}>
                          {cityName}
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Phone Input with Dial Code */}
              <div className="flex flex-col space-y-1.5">
                <label className="text-xs font-semibold text-gray-700 flex items-center gap-1.5">
                  <Phone size={14} className="text-gray-400" />
                  {t("admin.orders.phone", "Phone")}
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    readOnly
                    placeholder="+00"
                    value={phoneCode}
                    className="w-16 px-2 py-2.5 bg-gray-100 border border-gray-200 rounded-xl text-xs font-semibold text-center text-gray-600 focus:outline-none shrink-0"
                  />
                  <input
                    type="tel"
                    placeholder="e.g. 3001234567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                    className="w-full px-3.5 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 focus:outline-none focus:border-blue-500 transition-all"
                  />
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <div className="mt-6 pt-4 border-t border-gray-100 flex gap-3 justify-end shrink-0">
        <Button type="button" onClick={onClose} disabled={submitting}
          className="px-6 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 text-sm font-semibold text-gray-600">
          {t("admin.orders.cancel", "Cancel")}
        </Button>
        <Button type="button" onClick={handleSubmit} disabled={submitting || loading}
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-60
            text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-blue-100 transition-all">
          {submitting ? <Loader2 className="animate-spin" size={16} /> : <Pencil size={15} />}
          {submitting ? t("admin.orders.saving", "Saving…") : t("admin.orders.saveChanges", "Update Changes")}
        </Button>
      </div>
    </ModalWrapper>
  );
};