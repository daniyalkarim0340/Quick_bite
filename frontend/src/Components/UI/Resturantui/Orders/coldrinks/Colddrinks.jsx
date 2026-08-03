import { useEffect, useMemo, useState } from "react";
import Resturantcard from "../../../Resturantcard";
import { RestaurantCardSkeleton } from "../../../../reactkeleton";
import productApi from "../../../../../api/product";

const Colddrinks = ({ searchTerm = "", searchResults = [], onResults }) => {
  const [coldrinks, setColdrinks] = useState([]);
  const [loading, setLoading] = useState(true); // ← added

  const normalize = (value) => String(value ?? "").toLowerCase();
  const getCategoryName = (item) =>
    typeof item?.category === "object" ? item?.category?.name : item?.category;

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true); // ← start shimmer
      try {
        const categoryVariations = [
          "Cold Drinks",
          "cold drinks",
          "ColdDrinks",
          "colddrinks",
          "Drinks",
          "drinks",
          "Beverages",
          "beverages",
        ];
        let data = [];
        for (const category of categoryVariations) {
          try {
            const res = await productApi.getProductsByCategory(category);
            const result =
              res?.data?.product || res?.data?.products || res?.data || [];
            if (Array.isArray(result) && result.length > 0) {
              data = result;
              break;
            }
          } catch {
            continue;
          }
        }
        setColdrinks(data);
      } catch (error) {
        console.error("Error fetching cold drinks:", error);
        setColdrinks([]);
      } finally {
        setLoading(false); // ← stop shimmer
      }
    };
    fetchProducts();
  }, []);

  const filteredColdrinks = useMemo(() => {
    const query = normalize(searchTerm.trim());
    if (!query) return coldrinks;
    return coldrinks.filter((item) => normalize(item?.name).includes(query));
  }, [coldrinks, searchTerm]);

  const backendMatches = useMemo(() => {
    const query = normalize(searchTerm.trim());
    if (!query) return [];
    return searchResults.filter(
      (item) =>
        normalize(getCategoryName(item)).includes("colddrinks") &&
        normalize(item?.name).includes(query),
    );
  }, [searchResults, searchTerm]);

  const hasQuery = searchTerm.trim().length > 0;
  const displayColdrinks = (
    hasQuery
      ? backendMatches.length
        ? backendMatches
        : filteredColdrinks
      : filteredColdrinks
  ).slice(0, 6);

  useEffect(() => {
    onResults?.(displayColdrinks.length);
  }, [displayColdrinks.length, onResults]);

  // ✅ Hide section only when search is active and nothing matches — never during loading
  if (!loading && searchTerm.trim() && displayColdrinks.length === 0)
    return null;

  return (
    <section className="w-full mx-auto mb-37.75 max-w-382">
      <h2 className="text-[44px] text-[#E63946] font-bold font-poppins mt-17.75">
        Cold Drinks
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <RestaurantCardSkeleton count={6} noWrapper />
        ) : (
          displayColdrinks.map((item) => {
            const price =
              item.variants?.length > 0
                ? Math.min(...item.variants.map((v) => v.price))
                : item.price;
            const isAvailable =
              item.variants?.length > 0
                ? item.variants.some((v) => v.stock > 0)
                : item.stock > 0;
            return (
              <Resturantcard
                key={item._id}
                id={item._id}
                title={item.name}
                description={item.description}
                price={price}
                image={item.image?.secure_url || item.image}
                imgclass="object-cover w-full h-full"
                isAvailable={isAvailable}
              />
            );
          })
        )}
      </div>
    </section>
  );
};

export default Colddrinks;

