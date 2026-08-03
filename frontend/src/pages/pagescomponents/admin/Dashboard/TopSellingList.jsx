import FoodIconPlaceholder from "./FoodIconPlaceholder";

const TopSellingList = ({ products, t }) => {
  if (products.length === 0)
    return <p className="text-gray-400 text-[13px] font-poppins text-center py-10">{t("admin.dashboardPage.noSales")}</p>;

  return (
    <ul className="space-y-3">
      {products.map((product, index) => (
        <li
          key={product._id}
          className="flex items-center gap-3 pb-3 border-b border-gray-50 last:border-0 last:pb-0"
        >
          <span className="text-[12px] font-semibold text-gray-300 w-4 font-poppins shrink-0">{index + 1}</span>
          {product.image ? (
            <img src={product.image} alt={product.name} className="w-8 h-8 rounded-lg object-cover flex-shrink-0" />
          ) : (
            <FoodIconPlaceholder />
          )}
          <div className="flex-1 min-w-0">
            <p className="text-[12px] font-medium text-gray-800 font-poppins truncate">{product.name}</p>
            <p className="text-[11px] text-gray-400 font-poppins">
              {product.totalSold} {t("admin.dashboardPage.sold")}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default TopSellingList;
