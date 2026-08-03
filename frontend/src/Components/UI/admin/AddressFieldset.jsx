// ─────────────────────────────────────────────
// AddressFieldset.jsx
// Reusable component for delivery address fields (street, city, phone)
// Props: street, city, phone, onStreetChange, onCityChange, onPhoneChange, t, iconColor
// ─────────────────────────────────────────────
import { MapPin, Phone } from "lucide-react";
import Input from "../Input";
import { FieldLabel } from "./Modalhelpers";

export const AddressFieldset = ({
  street,
  city,
  phone,
  onStreetChange,
  onCityChange,
  onPhoneChange,
  t,
  iconColor = "text-orange-400",
}) => {
  return (
    <div className="bg-gray-50 rounded-2xl p-4 space-y-3">
      <div className="flex items-center gap-2 mb-1">
        <MapPin size={15} className={iconColor} />
        <FieldLabel>{t("admin.orders.deliveryAddress", "Delivery Address")}</FieldLabel>
      </div>
      <Input label={t("admin.orders.street", "Street")} placeholder="e.g. 12-B, Block 5"
        value={street} onChange={onStreetChange} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Input label={t("admin.orders.city", "City")} placeholder="e.g. Karachi"
          value={city} onChange={onCityChange} />
        <Input
          label={t("admin.orders.phone", "Phone")}
          type="tel"
          placeholder="e.g. 0300-1234567"
          value={phone}
          onChange={onPhoneChange}
          icon={Phone}
        />
      </div>
    </div>
  );
};
