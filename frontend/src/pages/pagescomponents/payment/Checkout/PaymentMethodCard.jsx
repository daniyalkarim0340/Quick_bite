const PaymentMethodCard = ({ selected, onClick, icon, label, sub }) => (
  <button
    type="button"
    onClick={onClick}
    className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all text-center w-full ${
      selected
        ? "border-[#2A9D8F] bg-[#FAFAFA] text-[#2A9D8F]"
        : "border-gray-200 text-gray-500 hover:border-gray-300 hover:bg-gray-50"
    }`}
  >
    <div className={selected ? "text-[#2A9D8F]" : "text-gray-400"}>{icon}</div>
    <span className="font-semibold text-[14px]">{label}</span>
    <span className="text-[12px] text-gray-400">{sub}</span>
  </button>
);

export default PaymentMethodCard;

