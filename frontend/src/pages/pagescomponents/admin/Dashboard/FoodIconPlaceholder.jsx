import { MdFastfood } from "react-icons/md";

const FoodIconPlaceholder = ({ colorClass = "bg-orange-50", iconClass = "text-[#E63946]" }) => (
  <div className={`w-8 h-8 rounded-lg ${colorClass} flex items-center justify-center flex-shrink-0`}>
    <MdFastfood className={`${iconClass} text-sm`} />
  </div>
);

export default FoodIconPlaceholder;

