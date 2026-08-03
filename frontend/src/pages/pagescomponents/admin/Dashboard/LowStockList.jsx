import FoodIconPlaceholder from "./FoodIconPlaceholder";

const getStockValue = (product) =>
  product.variants?.length > 0 ? Math.min(...product.variants.map((v) => v.stock)) : product.stock;

const LowStockList = ({ products, t }) => {
  if (products.length === 0)
    return <p className="text-gray-400 text-[13px] font-poppins text-center py-10">{t("admin.dashboardPage.allStocked")}</p>;

  return (
    <ul className="space-y-3">
      {products.map((product) => {
        const stockValue = getStockValue(product);
        const isOutOfStock = stockValue === 0;
        return (
          <li
            key={product._id}
            className="flex items-center gap-3 pb-3 border-b border-gray-50 last:border-0 last:pb-0"
          >
            {product.image?.secure_url ? (
              <img
                src={product.image.secure_url}
                alt={product.name}
                className="w-8 h-8 rounded-lg object-cover flex-shrink-0"
              />
            ) : (
              <FoodIconPlaceholder colorClass="bg-red-50" iconClass="text-red-400" />
            )}
            <div className="flex-1 min-w-0">
              <p className="text-[12px] font-medium text-gray-800 font-poppins truncate">{product.name}</p>
              <p className="text-[11px] text-gray-400 font-poppins capitalize">{product.category}</p>
            </div>
            <span
              className={`text-[11px] font-semibold px-2 py-0.5 rounded-full font-poppins shrink-0 ${
                isOutOfStock ? "bg-red-50 text-red-600" : "bg-orange-50 text-[#E63946]"
              }`}
            >
              {isOutOfStock ? t("admin.dashboardPage.out") : `${stockValue} ${t("admin.dashboardPage.left")}`}
            </span>
          </li>
        );
      })}
    </ul>
  );
};

export default LowStockList;

