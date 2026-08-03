const RiderBenefits = ({ t }) => {
  const benefits = [
    { titleKey: "flexibleSchedule", descKey: "flexibleScheduleDesc" },
    { titleKey: "competitivePay", descKey: "competitivePayDesc" },
    { titleKey: "support24_7", descKey: "support24_7Desc" },
    { titleKey: "instantPayouts", descKey: "instantPayoutsDesc" },
    { titleKey: "community", descKey: "communityDesc" },
    { titleKey: "noVehicleCost", descKey: "noVehicleCostDesc" },
  ];

  return (
    <section className="py-10 px-4 bg-white border-t border-gray-100">
      <div className="w-full max-w-5xl mx-auto">
        <p className="text-sm text-gray-400 mb-6">
          {t("home.riderRegistration.benefits.subtitle")} —{" "}
          <span className="font-medium text-gray-600">
            {t("home.riderRegistration.benefits.title")}
          </span>
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.map((b, i) => (
            <div
              key={i}
              className="bg-gray-50 rounded-2xl border border-gray-200 p-6"
            >
              <h3 className="text-sm font-bold text-gray-900 mb-2">
                {t(`home.riderRegistration.benefits.${b.titleKey}`)}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {t(`home.riderRegistration.benefits.${b.descKey}`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RiderBenefits;
