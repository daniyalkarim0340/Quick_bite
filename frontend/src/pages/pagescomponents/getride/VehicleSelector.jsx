import Button from "../../../Components/UI/Button";

const VehicleSelector = ({ selectedVehicle, onSelect, t }) => {
  const vehicleOptions = [
    {
      type: "Bicycle",
      icon: "🚲",
      label: t("home.riderRegistration.vehicleSelector.bicycle.name"),
      rate: t("home.riderRegistration.vehicleSelector.bicycle.rate"),
    },
    {
      type: "E-Bike",
      icon: "⚡",
      label: t("home.riderRegistration.vehicleSelector.ebike.name"),
      rate: t("home.riderRegistration.vehicleSelector.ebike.rate"),
    },
    {
      type: "Scooter",
      icon: "🛵",
      label: t("home.riderRegistration.vehicleSelector.scooter.name"),
      rate: t("home.riderRegistration.vehicleSelector.scooter.rate"),
    },
  ];

  return (
    <section className="py-10 px-4 bg-white border-b border-gray-100">
      <div className="w-full max-w-5xl mx-auto">
        <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
          {t("home.riderRegistration.vehicleSelector.title")}
        </p>
        <div
          className="flex gap-3 overflow-x-auto pb-1"
          style={{ scrollbarWidth: "none" }}
        >
          {vehicleOptions.map((opt) => {
            const active = selectedVehicle === opt.type;
            return (
              <Button
                key={opt.type}
                type="button"
                onClick={() => onSelect(opt.type)}
                className={`shrink-0 flex items-center gap-2.5 px-5 py-2.5 rounded-full border text-sm font-semibold transition-all
                  ${
                    active
                      ? "bg-[#E63946] text-white border-[#E63946] shadow-sm"
                      : "bg-gray-50 text-gray-600 border-gray-300 hover:border-[#E63946] hover:text-[#E63946]"
                  }`}
              >
                <span className="text-base">{opt.icon}</span>
                <span>{opt.label}</span>
                <span
                  className={`text-xs font-medium ${active ? "text-orange-100" : "text-gray-400"}`}
                >
                  {opt.rate}/hr
                </span>
              </Button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default VehicleSelector;

