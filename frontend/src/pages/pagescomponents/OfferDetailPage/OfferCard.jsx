import React from "react";
import Button from "../../../Components/UI/Button";
import ProductImageSwiper from "../../../Components/shared/ProductImageSwiper";
import getProductImages from "../../../Components/shared/GetProductImages";

const OfferCard = ({
  offer,
  heroImages,
  heroProduct,
  isClaimed,
  handleAddToCart,
  onBack,
  format,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden flex flex-col md:flex-row h-auto md:min-h-[520px]">
      {/* LEFT: text */}
      <div className="flex-1 flex flex-col min-h-0 p-5 md:p-8 overflow-y-auto">
        <div className="flex-1 min-h-0">
          {/* Discount badge */}
          <span className="inline-block bg-orange-100 text-orange-600 text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
            {offer.discountType === "percentage"
              ? `${offer.discountValue}% OFF`
              : `${format(offer.discountValue)} OFF`}
          </span>

          {/* Title */}
          <h3 className="text-3xl font-bold text-stone-800 leading-snug mb-2">
            {offer.title}
          </h3>

          {/* Description */}
          <p className="text-stone-500 text-sm leading-relaxed mb-6">
            {offer.description}
          </p>

          {/* Product list */}
          {offer.products?.length > 0 && (
            <div className="mb-4">
              <h4 className="text-xs font-semibold text-stone-700 uppercase tracking-wider mb-3">
                Included Products
              </h4>
              <div className="flex flex-col gap-2">
                {offer.products.map((p) => {
                  const originalPrice = p.originalPrice || p.price || 0;
                  const finalPrice = p.finalPrice || p.discountedPrice || 0;
                  return (
                    <div
                      key={p._id}
                      className="flex items-center gap-3 bg-stone-50 border border-stone-200 px-4 py-3 rounded-xl"
                    >
                      <img
                        src={
                          getProductImages(p)[0] ||
                          p.image?.secure_url ||
                          p.image
                        }
                        alt={p.name}
                        className="w-12 h-12 object-cover rounded-lg flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-stone-700 truncate">
                          {p.name}
                        </p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-xs line-through text-stone-400">
                            {format(originalPrice)}
                          </span>
                          <span className="text-xs text-orange-500 font-bold">
                            {format(finalPrice)}
                          </span>
                        </div>
                      </div>
                    </div>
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
              ← Back
            </Button>
            <Button
              type="button"
              onClick={handleAddToCart}
              disabled={isClaimed}
              className={`flex-1 px-6 py-3 rounded-xl font-semibold text-sm transition-colors duration-200 shadow-sm text-white ${
                isClaimed
                  ? "bg-stone-400 cursor-not-allowed"
                  : "bg-orange-500 hover:bg-orange-600"
              }`}
            >
              {isClaimed ? "Offer Already Claimed" : "Add to Cart"}
            </Button>
          </div>
        </div>
      </div>

      {/* RIGHT: image swiper */}
      <ProductImageSwiper
        images={heroImages}
        altBase={offer.title}
        id={heroProduct?._id || "offer"}
      />
    </div>
  );
};

export default OfferCard;
