const DetailBox = ({ label, value, full = false }) => (
  <div className={`bg-gray-50 rounded-2xl p-5 border border-gray-100 ${full ? 'col-span-full' : ''}`}>
    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">
      {label}
    </label>
    <span className="text-sm font-bold text-gray-800 break-all">
      {value || "Not Provided"}
    </span>
  </div>
);

export default DetailBox;
