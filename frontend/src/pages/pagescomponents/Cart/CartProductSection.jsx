import Foodcard from "../../../Components/UI/CartUI/Foodcard";
import Resturantcard from "../../../Components/UI/Resturantcard";
import { RestaurantCardSkeleton, FoodCardSkeleton } from "../../../Components/reactkeleton";
import { toFoodCard, toRestaurantCard } from "./helpers";

const CartProductSection = ({
  loading,
  selectedCategory,
  isCategoryAvailable,
  visibleProducts,
  priceSearchActive,
  useFoodCard,
}) => {
  // ─── Coming soon — unavailable category ───────────────
  if (!loading && !isCategoryAvailable) {
    return (
      <div className="w-full text-center py-24">
        <h2 className="text-3xl md:text-[44px] font-bold font-poppins mb-4 text-gray-400">
          {selectedCategory}
        </h2>
        <p className="text-xl text-gray-400 font-poppins font-medium">
          🚧 This section is coming soon. Stay tuned!
        </p>
      </div>
    );
  }

  // ─── No products found (available category, empty) ─────
  if (
    !loading &&
    isCategoryAvailable &&
    visibleProducts.length === 0 &&
    !priceSearchActive
  ) {
    return (
      <div className="w-full text-center py-24">
        <h2 className="text-3xl md:text-[44px] font-bold font-poppins mb-4 text-gray-400">
          {selectedCategory}
        </h2>
        <p className="text-xl text-gray-400 font-poppins font-medium">
          No products found in this category.
        </p>
      </div>
    );
  }

  // ─── No products found for price search ────────────────
  if (!loading && priceSearchActive && visibleProducts.length === 0) {
    return (
      <div className="w-full text-center py-24">
        <h2 className="text-3xl md:text-[44px] font-bold font-poppins mb-4 text-gray-400">
          No products found for this price.
        </h2>
        <p className="text-xl text-gray-400 font-poppins font-medium">
          Try a different price.
        </p>
      </div>
    );
  }

  // ─── Products grid ────────────────────────────────────
  return (
    (isCategoryAvailable || priceSearchActive) && (
      <section className="w-full mx-auto mb-12 max-w-382">
        {useFoodCard ? (
          <div className="grid grid-cols-1 gap-8">
            {loading ? (
              <FoodCardSkeleton count={3} />
            ) : (
              visibleProducts.map((item) => (
                <Foodcard key={item._id} {...toFoodCard(item)} />
              ))
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {loading ? (
              <RestaurantCardSkeleton count={6} noWrapper />
            ) : (
              visibleProducts.map((item) => (
                <Resturantcard key={item._id} {...toRestaurantCard(item)} />
              ))
            )}
          </div>
        )}
      </section>
    )
  );
};

export default CartProductSection;
