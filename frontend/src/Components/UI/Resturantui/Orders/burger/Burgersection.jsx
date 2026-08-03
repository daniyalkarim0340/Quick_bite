import { useEffect, useMemo, useState } from "react";
import Resturantcard from "../../../Resturantcard";
import { RestaurantCardSkeleton } from "../../../../reactkeleton";
import productApi from "../../../../../api/product";

const Burgersection = ({ searchTerm = "", searchResults = [], onResults }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true); // ← added

  const normalize = (value) => String(value ?? "").toLowerCase();
  const getCategoryName = (item) =>
    typeof item?.category === "object" ? item?.category?.name : item?.category;

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true); // ← start shimmer
      try {
        const categoryVariations = ["Burgers", "burger", "burgers", "Burger"];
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
        setProducts(data);
      } catch (error) {
        console.error("Error fetching burgers:", error);
        setProducts([]);
      } finally {
        setLoading(false); // ← stop shimmer
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    const query = normalize(searchTerm.trim());
    if (!query) return products;
    return products.filter((item) => normalize(item?.name).includes(query));
  }, [products, searchTerm]);

  const backendMatches = useMemo(() => {
    const query = normalize(searchTerm.trim());
    if (!query) return [];
    return searchResults.filter(
      (item) =>
        normalize(getCategoryName(item)).includes("burger") &&
        normalize(item?.name).includes(query)
    );
  }, [searchResults, searchTerm]);

  const hasQuery = searchTerm.trim().length > 0;
  const displayProducts = (
    hasQuery
      ? backendMatches.length
        ? backendMatches
        : filteredProducts
      : filteredProducts
  ).slice(0, 6);

  useEffect(() => {
    onResults?.(displayProducts.length);
  }, [displayProducts.length, onResults]);

  // ✅ Hide section only when search is active and nothing matches — never during loading
  if (!loading && searchTerm.trim() && displayProducts.length === 0) return null;

  return (
    <section className="w-full mx-auto mb-31 max-w-382 px-4">
      <h2 className="text-3xl md:text-[44px] font-bold font-poppins mb-10 mt-17.75">
        Burgers
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
        {loading ? (
          <RestaurantCardSkeleton count={6} noWrapper />
        ) : (
          displayProducts.map((item) => {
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
                imgclass="object-cover w-full h-48 xl:h-full xl:w-full"
                isAvailable={isAvailable}
              />
            );
          })
        )}
      </div>
    </section>
  );
};

export default Burgersection;