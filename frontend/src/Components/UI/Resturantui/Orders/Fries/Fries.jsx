import { useEffect, useMemo, useState } from "react";
import Resturantcard from "../../../Resturantcard";
import { RestaurantCardSkeleton } from "../../../../reactkeleton";
import productApi from "../../../../../api/product";

const Fries = ({ searchTerm = "", searchResults = [], onResults }) => {
  const [fries, setFries] = useState([]);
  const [loading, setLoading] = useState(true); // ← added

  const normalize = (value) => String(value ?? "").toLowerCase();
  const getCategoryName = (item) =>
    typeof item?.category === "object" ? item?.category?.name : item?.category;

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true); // ← start shimmer
      try {
        const categoryVariations = ["Fries", "fries", "Fry", "fry"];
        let data = [];
        for (const category of categoryVariations) {
          try {
            const res = await productApi.getProductsByCategory(category);
            const result = res?.data?.product || res?.data?.products || res?.data || [];
            if (Array.isArray(result) && result.length > 0) {
              data = result;
              break;
            }
          } catch {
            continue;
          }
        }
        setFries(data);
      } catch (error) {
        console.error("Error fetching fries:", error);
        setFries([]);
      } finally {
        setLoading(false); // ← stop shimmer
      }
    };
    fetchProducts();
  }, []);

  const filteredFries = useMemo(() => {
    const query = normalize(searchTerm.trim());
    if (!query) return fries;
    return fries.filter((item) => normalize(item?.name).includes(query));
  }, [fries, searchTerm]);

  const backendMatches = useMemo(() => {
    const query = normalize(searchTerm.trim());
    if (!query) return [];
    return searchResults.filter(
      (item) =>
        normalize(getCategoryName(item)).includes("fries") &&
        normalize(item?.name).includes(query)
    );
  }, [searchResults, searchTerm]);

  const hasQuery = searchTerm.trim().length > 0;
  const displayFries = (
    hasQuery
      ? backendMatches.length
        ? backendMatches
        : filteredFries
      : filteredFries
  ).slice(0, 6);

  useEffect(() => {
    onResults?.(displayFries.length);
  }, [displayFries.length, onResults]);

  // ✅ Hide section only when search is active and nothing matches — never during loading
  if (!loading && searchTerm.trim() && displayFries.length === 0) return null;

  return (
    <section className="w-full mx-auto mb-29.75 max-w-382">
      <h2 className="text-[44px] text-[#E63946] font-bold font-poppins mt-17.75">
        Fries
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <RestaurantCardSkeleton count={6} noWrapper />
        ) : (
          displayFries.map((item) => {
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
                image={item.image?.secure_url || item.image || ""}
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

export default Fries;
