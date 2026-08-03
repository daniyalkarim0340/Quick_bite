const SectionCard = ({ title, icon, children }) => (
  <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
    <div className="flex items-center gap-2 mb-4">
      {icon}
      <h2 className="text-[16px] font-semibold text-[#1F2937]">{title}</h2>
    </div>
    {children}
  </div>
);

export default SectionCard;

