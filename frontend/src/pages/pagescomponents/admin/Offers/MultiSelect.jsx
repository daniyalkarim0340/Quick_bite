import { useTranslation } from "react-i18next";
import { ChevronDown, Check, Layers } from "lucide-react";
import Button from "../../../../Components/UI/Button";

export const MultiSelect = ({
  label,
  items,
  selected,
  open,
  onToggle,
  onSelect,
  type = "product",
  error,
}) => {
  const { t } = useTranslation();
  const isProduct = type === "product";

  return (
    <div className="relative">
      <label className="block text-xs font-black uppercase text-gray-500 mb-2">
        {label} ({selected.length} {t("admin.offers.selected")})
      </label>
      <Button
        type="button"
        onClick={onToggle}
        className={`w-full bg-gray-50 rounded-2xl px-5 py-3.5 text-left flex items-center justify-between outline-none focus:ring-2 ${
          error ? "ring-2 ring-red-400" : "focus:ring-orange-100"
        }`}
      >
        <span className={selected.length > 0 ? "text-gray-900" : "text-gray-400"}>
          {selected.length > 0 ? `${selected.length} ${type === "product" ? t("admin.offers.products") : t("admin.offers.categories")} ${t("admin.offers.selected")}` : t("admin.offers.clickToSelect")}
        </span>
        <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${open ? "rotate-180" : ""}`} />
      </Button>
      {error && <p className="text-red-500 text-xs mt-1 ml-1">{error}</p>}

      {open && (
        <div className="absolute z-50 w-full mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 max-h-[150px] overflow-y-auto" onWheel={(e) => e.stopPropagation()}>
          {items.length === 0 ? (
            <p className="p-4 text-sm text-gray-400 text-center">{type === "product" ? t("admin.offers.noProducts") : t("admin.offers.noCategories")}</p>
          ) : (
            items.map((item) => {
              const id = item._id;
              const isSelected = selected.includes(id);
              return (
                <label
                  key={id}
                  className={`flex items-center p-3 cursor-pointer border-b border-gray-50 last:border-0 ${
                    isSelected ? (isProduct ? "bg-orange-50" : "bg-blue-50") : "hover:bg-gray-50"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded border flex items-center justify-center mr-3 ${
                      isSelected
                        ? isProduct
                          ? "bg-orange-500 border-orange-500"
                          : "bg-blue-500 border-blue-500"
                        : "border-gray-300 bg-white"
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 text-white" />}
                  </div>
                  <input type="checkbox" className="hidden" checked={isSelected} onChange={() => onSelect(id)} />
                  {isProduct ? (
                    <>
                      <img
                        src={item.image?.secure_url}
                        alt={item.name}
                        className="w-8 h-8 rounded-lg object-cover bg-gray-100 mr-3"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{item.name}</p>
                        <p className="text-xs text-gray-500">₹{item.price}</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <Layers className="w-5 h-5 text-blue-400 mr-3" />
                      <span className="text-sm font-medium text-gray-900">{item.name}</span>
                    </>
                  )}
                </label>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};
