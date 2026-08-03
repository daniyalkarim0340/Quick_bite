// ─────────────────────────────────────────────
// CreateOrderModal.jsx
// Props: onClose, onSuccess, t
// ─────────────────────────────────────────────
import { useState, useEffect } from "react";
import {
  Loader2, Plus, ShoppingBag,
  MapPin, Phone, CreditCard, ClipboardList, User, Globe
} from "lucide-react";
import { ModalWrapper } from "../Adminshared";
import Button from "../../Button";
import { ADMINORDER_PAGE_API } from "../../../../api/adminapis/adminOrderapi";
import {
  FieldLabel, FieldSelect,
  PaymentMethodOptions, PaidToggle,
  ProductSearchItem, EMPTY_ITEM,
} from "../Modalhelpers";
import Input from "../../Input";
import TextEditor from "../../../textEditor";
import { AddressFieldset } from "../AddressFieldset";

// Import your location API functions
import { getCountries, getCitiesByCountry } from "../../../../api/locationApi";

export const CreateOrderModal = ({ onClose, onSuccess, t }) => {
  const [submitting, setSubmitting] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [items, setItems] = useState([{ ...EMPTY_ITEM }]);
  const [description, setDescription] = useState("");
  
  // Location States
  const [countries, setCountries] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedCountryIso, setSelectedCountryIso] = useState("");
  const [selectedCountryName, setSelectedCountryName] = useState("");
  const [city, setCity] = useState("");
  const [street, setStreet] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneCode, setPhoneCode] = useState("");
  const [loadingCities, setLoadingCities] = useState(false);

  const [paymentMethod, setPaymentMethod] = useState("cash_on_delivery");
  const [isPaid, setIsPaid] = useState(false);

  const totalAmount = items.reduce((s, i) => s + (i.price || 0) * (i.quantity || 0), 0);
  const addItem = () => setItems((p) => [...p, { ...EMPTY_ITEM }]);
  const removeItem = (idx) => setItems((p) => p.filter((_, i) => i !== idx));
  const updateItem = (idx, patch) => setItems((p) => p.map((it, i) => (i === idx ? { ...it, ...patch } : it)));

  // 1. Load Countries on mount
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

  // 2. Handle Country Change (Fetch cities & auto-set phone code)
  const handleCountryChange = async (e) => {
    const iso2 = e.target.value;
    setSelectedCountryIso(iso2);
    setCity("");
    setCities([]);

    const selectedCountryObj = countries.find((c) => c.iso2 === iso2);
    if (selectedCountryObj) {
      setSelectedCountryName(selectedCountryObj.name);
      setPhoneCode(selectedCountryObj.phoneCode ? `+${selectedCountryObj.phoneCode}` : "");
    } else {
      setSelectedCountryName("");
      setPhoneCode("");
    }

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

  const handleSubmit = async () => {
    if (!customerName.trim() || !customerEmail.trim())
      return alert(t("admin.orders.validationCustomer", "Please fill in customer details."));
    if (items.some((i) => !i.productId))
      return alert(t("admin.orders.validationItems", "Please select a product for every item."));

    try {
      setSubmitting(true);
      
      // Combine phone code with raw phone number
      const fullPhoneNumber = phoneCode ? `${phoneCode} ${phone.trim()}` : phone.trim();

      await ADMINORDER_PAGE_API.adminCreateOrder({
        customer: { name: customerName.trim(), email: customerEmail.trim() },
        items: items.map((i) => ({ product: i.productId, size: i.size, quantity: i.quantity })),
        description: description.trim(),
        deliveryAddress: { 
          country: selectedCountryName,
          city: city.trim(),
          street: street.trim(), 
          phone: fullPhoneNumber 
        },
        paymentMethod,
        isPaid,
      });
      onSuccess?.();
      onClose();
    } catch (err) {
      alert(err.response?.data?.message || t("admin.orders.failedCreate", "Failed to create order."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ModalWrapper onClose={onClose} maxWidth="max-w-2xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 shrink-0">
        <div className="bg-orange-100 p-2 rounded-xl"><Plus size={22} className="text-orange-500" /></div>
        <div>
          <h2 className="text-xl font-bold text-gray-800">{t("admin.orders.createOrder", "Create New Order")}</h2>
          <p className="text-sm text-gray-400">{t("admin.orders.createOrderSubtitle", "Fill in the details to place a new order")}</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-6 pr-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {/* Customer */}
        <div className="bg-gray-50 rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <User size={15} className="text-orange-400" />
            <FieldLabel>{t("admin.orders.customer", "Customer")}</FieldLabel>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input label={t("admin.orders.customerName", "Full Name")} placeholder="e.g. Ali Hassan"
              value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
            <Input label={t("admin.orders.customerEmail", "Email")} type="email" placeholder="e.g. ali@example.com"
              value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} />
          </div>
        </div>

        {/* Items */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <ShoppingBag size={15} className="text-orange-400" />
              <FieldLabel>{t("admin.orders.items", "Items")} ({items.length})</FieldLabel>
            </div>
            <Button type="button" onClick={addItem}
              className="flex items-center gap-1.5 text-xs font-bold text-orange-500 hover:text-orange-600
                hover:bg-orange-50 px-3 py-1.5 rounded-lg transition-all border border-orange-200">
              <Plus size={13} /> {t("admin.orders.addItem", "Add Item")}
            </Button>
          </div>
          <div className="space-y-3">
            {items.map((item, idx) => (
              <ProductSearchItem key={idx} index={idx} item={item}
                onUpdate={updateItem} onRemove={removeItem} showRemove={items.length > 1} t={t} />
            ))}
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
            <MapPin size={15} className="text-orange-400" />
            <FieldLabel>{t("admin.orders.deliveryAddress", "Delivery Address")}</FieldLabel>
          </div>
          
          <Input label={t("admin.orders.street", "Street")} placeholder="e.g. 12-B, Block 5"
            value={street} onChange={(e) => setStreet(e.target.value)} />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Country Dropdown */}
            <FieldSelect
              label={t("admin.orders.country", "Country")}
              value={selectedCountryIso}
              onChange={handleCountryChange}
            >
              <option value="">{t("admin.orders.selectCountry", "Select Country")}</option>
              {countries.map((c) => (
                <option key={c.iso2} value={c.iso2}>
                  {c.name}
                </option>
              ))}
            </FieldSelect>

            {/* City Dropdown */}
            <FieldSelect
              label={t("admin.orders.city", "City")}
              value={city}
              onChange={(e) => setCity(e.target.value)}
              disabled={!selectedCountryIso || loadingCities}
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
            </FieldSelect>
          </div>

          {/* Phone Field with Dial Code */}
          <div>
            <FieldLabel>{t("admin.orders.phone", "Phone")}</FieldLabel>
            <div className="flex gap-2">
              <input
                type="text"
                readOnly
                placeholder="+00"
                value={phoneCode}
                className="w-20 px-3 py-2 bg-gray-100 border border-gray-200 rounded-xl text-sm font-semibold text-center text-gray-600 focus:outline-none"
              />
              <div className="flex-1">
                <Input
                  type="tel"
                  placeholder="e.g. 3001234567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  icon={Phone}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Payment */}
        <div className="bg-gray-50 rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <CreditCard size={15} className="text-orange-400" />
            <FieldLabel>{t("admin.orders.payment", "Payment")}</FieldLabel>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <FieldSelect label={t("admin.orders.method", "Method")}
              value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
              <PaymentMethodOptions />
            </FieldSelect>
            <div>
              <FieldLabel>{t("admin.orders.paymentStatus", "Payment Status")}</FieldLabel>
              <PaidToggle value={isPaid} onChange={setIsPaid} t={t} />
            </div>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-gray-200">
            <span className="text-sm font-bold text-gray-700">
              {t("admin.orders.totalAmount", "Estimated Total")}
            </span>
            <span className="text-xl font-extrabold text-orange-500">Rs. {totalAmount.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-6 pt-4 border-t border-gray-100 flex gap-3 justify-end shrink-0">
        <Button type="button" onClick={onClose} disabled={submitting}
          className="px-6 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 text-sm font-semibold text-gray-600">
          {t("admin.orders.cancel", "Cancel")}
        </Button>
        <Button type="button" onClick={handleSubmit} disabled={submitting}
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-60
            text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-orange-100 transition-all">
          {submitting ? <Loader2 className="animate-spin" size={16} /> : <Plus size={16} />}
          {submitting ? t("admin.orders.creating", "Creating...") : t("admin.orders.createOrder", "Create Order")}
        </Button>
      </div>
    </ModalWrapper>
  );
};