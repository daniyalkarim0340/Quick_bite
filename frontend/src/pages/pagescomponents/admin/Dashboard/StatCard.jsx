const StatCard = ({ icon, iconBg, label, value, loading }) => (
  <div className="bg-white border border-gray-100 rounded-xl p-4 sm:p-6 flex items-center gap-4 sm:gap-5">
    <div className={`w-11 h-11 sm:w-14 sm:h-14 rounded-xl ${iconBg} flex items-center justify-center flex-shrink-0`}>
      {icon}
    </div>
    <div>
      <p className="text-[12px] sm:text-[13px] text-gray-500 font-poppins mb-0.5 sm:mb-1">{label}</p>
      <p className="text-[24px] sm:text-[32px] font-semibold text-gray-800 font-poppins leading-none">
        {loading ? "..." : value}
      </p>
    </div>
  </div>
);

export default StatCard;
