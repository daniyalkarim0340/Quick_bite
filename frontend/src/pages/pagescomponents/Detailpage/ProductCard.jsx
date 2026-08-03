import React from "react";
import Button from "../../../Components/UI/Button";
import StarRating from "../../../Components/shared/StarRating";
import ProductImageSwiper from "../../../Components/shared/ProductImageSwiper";

const ProductCard = ({
  product,
  selectedVariant,
  setSelectedVariant,
  categoryLabel,
  productImages,
  quickRating,
  format,
  onBack,
  onAddToCart,
  t,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden flex flex-col md:flex-row h-auto md:min-h-[520px]">
      {/* LEFT: text */}
      <div className="flex-1 flex flex-col min-h-0 p-5 md:p-8 overflow-y-auto">
        <div className="flex-1 min-h-0">
          {categoryLabel && (
            <span className="inline-block bg-orange-100 text-orange-600 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
              {categoryLabel}
            </span>
          )}

          <h3 className="text-3xl font-bold text-stone-800 leading-snug mb-2">
            {product.name}
          </h3>

          {/* Price + quick rating */}
          <div className="flex items-center gap-4 mb-4">
            <p className="text-2xl font-bold text-orange-500">
              {format(selectedVariant?.price || product.price)}
            </p>
            {quickRating && (
              <div className="flex items-center gap-2">
                <StarRating rating={quickRating.avg} />
                <span className="text-sm text-stone-400">
                  {quickRating.avg.toFixed(1)}
                  <span className="ml-1">({quickRating.count})</span>
                </span>
              </div>
            )}
          </div>

          <p className="text-stone-500 text-sm leading-relaxed mb-6">
            {product.description}
          </p>

          {/* Variants */}
          {Array.isArray(product.variants) && product.variants.length > 0 && (
            <div className="mb-4">
              <h4 className="text-xs font-semibold text-stone-700 uppercase tracking-wider mb-3">
                {t("home.detail.selectSize")}
              </h4>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const isSelected =
                    selectedVariant?._id === variant._id ||
                    selectedVariant?.size === variant.size;
                  return (
                    <Button
                      key={variant._id || variant.size}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all border ${
                        isSelected
                          ? "bg-orange-500 text-white border-orange-500"
                          : "bg-stone-50 text-stone-700 border-stone-200 hover:border-orange-300"
                      }`}
                    >
                      <span>{variant.size}</span>
                      <span className={isSelected ? "text-orange-100" : "text-stone-300"}>·</span>
                      <span className={isSelected ? "text-white" : "text-orange-500 font-semibold"}>
                        {format(variant.price)}
                      </span>
                    </Button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="pt-4 mt-4 border-t border-stone-100 flex-shrink-0">
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              type="button"
              onClick={onBack}
              className="flex-1 px-6 py-3 rounded-xl border border-stone-200 text-stone-600 font-medium text-sm hover:bg-stone-50 transition-colors duration-200"
            >
              ← {t("home.detail.backToRestaurant")}
            </Button>
            <Button
              type="button"
              onClick={onAddToCart}
              className="flex-1 px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm transition-colors duration-200 shadow-sm"
            >
              {t("home.detail.addToCart")}
            </Button>
          </div>
        </div>
      </div>

      {/* RIGHT: image swiper */}
      <ProductImageSwiper
        images={productImages}
        altBase={product.name}
        id={product._id}
      />
    </div>
  );
};

export default ProductCard;
