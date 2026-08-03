import Button from "../../../../Components/UI/Button";

const SectionCard = ({ title, icon, onViewAll, loading, children, t }) => (
  <div className="bg-white border border-gray-100 rounded-xl p-4">
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-[13px] sm:text-[14px] font-semibold text-gray-800 font-poppins">{title}</h2>
      <div className="flex items-center gap-2">
        {icon}
        {onViewAll && (
          <Button type="button" onClick={onViewAll} className="text-[11px] text-[#E63946] font-poppins hover:underline">
            {t("admin.dashboardPage.viewAll")}
          </Button>
        )}
      </div>
    </div>
    {loading
      ? <p className="text-gray-400 text-[13px] font-poppins text-center py-10">{t("admin.dashboardPage.loading")}</p>
      : children}
  </div>
);

export default SectionCard;

