// ─────────────────────────────────────────────
// modalHelpers.jsx
// Tiny primitives reused by every modal
// ─────────────────────────────────────────────
import { X, Search, ShoppingBag } from "lucide-react";
import { useState } from "react";
import Input from "../Input";
import productApi from "../../../api/product.jsx";
import Autocomplete from "../../shared/Autocomplete";

export const FieldLabel = ({ children }) => (
  <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1.5">
    {children}
  </p>
);

export const FieldSelect = ({ label, children, ...props }) => (
  <div>
    {label && <FieldLabel>{label}</FieldLabel>}
    <select
      {...props}
      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm
        text-gray-800 outline-none focus:border-orange-400 focus:ring-2
        focus:ring-orange-100 transition-all cursor-pointer"
    >
      {children}
    </select>
  </div>
);

export const PaymentMethodOptions = () => (
  <>
    <option value="cash_on_delivery">Cash on Delivery</option>
    <option value="card">Card</option>
  </>
);

export const PaidToggle = ({ value, onChange, t }) => (
  <div className="flex gap-2">
    {[false, true].map((val) => (
      <button
        key={String(val)}
        type="button"
        onClick={() => onChange(val)}
        className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all border ${
          value === val
            ? val
              ? "bg-green-500 text-white border-green-500 shadow-md shadow-green-100"
              : "bg-red-500  text-white border-red-500  shadow-md shadow-red-100"
            : "border-gray-200 text-gray-400 hover:bg-white"
        }`}
      >
        {val
          ? t("admin.orders.paid", "Paid")
          : t("admin.orders.unpaid", "Unpaid")}
      </button>
    ))}
  </div>
);

export const EMPTY_ITEM = {
  productId: "",
  name: "",
  price: 0,
  size: "",
  quantity: 1,
  stock: null,
  variants: [],
  image: null,
};

// ─────────────────────────────────────────────
// ProductSearchItem — used in Create/Edit order modals
// ─────────────────────────────────────────────
export const ProductSearchItem = ({
  index,
  item,
  onUpdate,
  onRemove,
  showRemove,
  t,
}) => {
  const [query, setQuery] = useState(item.name || "");

  const getSuggestions = async (q) => {
    if (q === item.name) return null;
    const { data } = await productApi.searchProducts(q);
    return data?.product || [];
  };

  const selectProduct = (product) => {
    const hasVariants =
      Array.isArray(product.variants) && product.variants.length > 0;
    const firstVariant = hasVariants ? product.variants[0] : null;
    const price =
      Number(product.price) > 0
        ? Number(product.price)
        : Number(firstVariant?.price) || 0;
    onUpdate(index, {
      productId: product._id,
      name: product.name,
      price,
      size: firstVariant?.size || "",
      quantity: 1,
      stock: product.stock ?? null,
      variants: product.variants || [],
      image: product.image?.secure_url || null,
    });
    setQuery(product.name);
  };

  const handleSizeChange = (size) => {
    const variant = item.variants.find((v) => v.size === size);
    onUpdate(index, {
      ...item,
      size,
      price: variant ? Number(variant.price) : item.price,
    });
  };

  const handleQuantityChange = (val) => {
    const qty = Math.max(1, parseInt(val) || 1);
    onUpdate(index, {
      ...item,
      quantity: Math.min(qty, item.stock ?? Infinity),
    });
  };

  const subtotal = (item.price || 0) * (item.quantity || 0);
  const hasVariants = item.variants.length > 0;

  return (
    <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">
          {t("admin.orders.item", "Item")} #{index + 1}
        </span>
        {showRemove && (
          <button
            type="button"
            onClick={() => onRemove(index)}
            className="p-1 text-gray-300 hover:text-red-500 rounded-lg transition-colors"
          >
            <X size={14} />
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* Product search */}
        <div className="col-span-2 relative">
          <FieldLabel>{t("admin.orders.itemName", "Product")}</FieldLabel>
          <Autocomplete
            placeholder={t("admin.orders.searchProduct", "Search product…")}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (!e.target.value) onUpdate(index, { ...EMPTY_ITEM });
            }}
            onSelect={selectProduct}
            getSuggestions={getSuggestions}
            emptyText={t("admin.orders.noProductsFound", "No products found")}
            icon={
              item.image
                ? () => (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-5 h-5 rounded object-cover"
                    />
                  )
                : Search
            }
            inputClassName={item.image ? "pl-12" : ""}
            renderItem={(product) => (
              <span className="flex items-center gap-3">
                {product.image?.secure_url ? (
                  <img
                    src={product.image.secure_url}
                    alt={product.name}
                    className="w-8 h-8 rounded-lg object-cover shrink-0 border border-gray-100"
                  />
                ) : (
                  <span className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center shrink-0">
                    <ShoppingBag size={14} className="text-orange-400" />
                  </span>
                )}
                <span className="flex-1 min-w-0">
                  <span className="block text-sm font-semibold text-gray-800 truncate">
                    {product.name}
                  </span>
                  <span className="block text-xs text-gray-400">
                    Rs.{" "}
                    {Number(
                      product.price || product.variants?.[0]?.price || 0,
                    ).toLocaleString()}
                    {product.stock != null && (
                      <span
                        className={`ml-2 font-medium ${product.stock === 0 ? "text-red-500" : "text-green-600"}`}
                      >
                        ·{" "}
                        {product.stock === 0
                          ? t("admin.orders.outOfStock", "Out of stock")
                          : `${product.stock} ${t("admin.orders.inStock", "in stock")}`}
                      </span>
                    )}
                  </span>
                </span>
              </span>
            )}
          />
        </div>

        {/* Size */}
        {hasVariants ? (
          <div className="flex flex-col">
            <FieldLabel>{t("admin.orders.size", "Size")}</FieldLabel>
            <select
              value={item.size}
              onChange={(e) => handleSizeChange(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm
                text-gray-800 outline-none focus:border-orange-400 focus:ring-2
                focus:ring-orange-100 transition-all cursor-pointer h-[48px]"
            >
              {item.variants.map((v) => (
                <option key={v.size} value={v.size}>
                  {v.size} — Rs. {Number(v.price).toLocaleString()}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <Input
            label={t("admin.orders.size", "Size")}
            placeholder="e.g. Large"
            value={item.size}
            onChange={(e) =>
              onUpdate(index, { ...item, size: e.target.value })
            }
            disabled={!item.productId}
          />
        )}

        {/* Price (readonly) */}
        <div>
          <FieldLabel>{t("admin.orders.price", "Price (Rs.)")}</FieldLabel>
          <div
            className="w-full bg-gray-100 border border-gray-200 rounded-xl px-3.5 py-2.5
            text-sm font-semibold text-gray-700 select-none h-[48px] flex items-center"
          >
            {item.price ? `Rs. ${Number(item.price).toLocaleString()}` : "—"}
          </div>
        </div>

        {/* Quantity */}
        <Input
          label={t("admin.orders.quantity", "Qty")}
          type="number"
          min="1"
          max={item.stock ?? undefined}
          placeholder="1"
          value={item.quantity}
          disabled={!item.productId}
          onChange={(e) => handleQuantityChange(e.target.value)}
        />

        <div className="col-span-2 sm:col-span-4 flex items-center justify-end mt-2">
          <p className="text-xs text-gray-400">
            {t("admin.orders.subtotal", "Subtotal")}:{" "}
            <span className="font-bold text-gray-700">
              Rs. {subtotal.toLocaleString()}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};
