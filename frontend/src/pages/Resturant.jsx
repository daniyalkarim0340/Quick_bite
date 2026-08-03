import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import Mapresturant from "../Components/UI/Resturantui/Mapresturant/map";
import DiscountCards from "../Components/UI/Resturantui/offerscards/DiscountCards";
import Fries from "../Components/UI/Resturantui/Orders/Fries/Fries";
import Burgersection from "../Components/UI/Resturantui/Orders/burger/Burgersection";
import Restauranthero from "../Components/UI/Resturantui/resturanthero/hero";
import Colddrinks from "../Components/UI/Resturantui/Orders/coldrinks/Colddrinks";
import Foodnav from "../Components/UI/Resturantui/Food-nav/nav";
import Review from "../Components/UI/Resturantui/review-section/Review";
import PopularRestaurants from "../Components/UI/homeui/Popular-resturant/resturant";
import Searchmenu from "../Components/UI/Resturantui/Search-menu/menu";
import Contact from "../Components/UI/Resturantui/Contactresturant/contact";
import Foodcard from "../Components/UI/CartUI/Foodcard";
import productApi from "../api/product";

const Resturant = () => {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [dealItems, setDealItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("Offers"); // Default to Offers
  const [counts, setCounts] = useState({
    burgers: 0,
    fries: 0,
    colddrinks: 0,
    deals: 0,
  });

  const hasSearch = useMemo(() => searchTerm.trim().length > 0, [searchTerm]);
  const totalMatches = useMemo(
    () => counts.burgers + counts.fries + counts.colddrinks + counts.deals,
    [counts],
  );

  const isDealQuery = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return query.startsWith("de");
  }, [searchTerm]);

  const handleBurgerResults = useCallback((count) => {
    setCounts((prev) => ({ ...prev, burgers: count }));
  }, []);

  const handleFriesResults = useCallback((count) => {
    setCounts((prev) => ({ ...prev, fries: count }));
  }, []);

  const handleColddrinksResults = useCallback((count) => {
    setCounts((prev) => ({ ...prev, colddrinks: count }));
  }, []);

  const handleCategorySelect = useCallback((category) => {
    setSelectedCategory(category);
  }, []);

  useEffect(() => {
    const query = searchTerm.trim();

    if (!query) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const timeoutId = setTimeout(async () => {
      try {
        const res = await productApi.searchProducts(query);
        const data =
          res?.data?.product || res?.data?.products || res?.data || [];
        setSearchResults(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Search error:", error);
        setSearchResults([]);
      } finally {
        setIsSearching(false);
      }
    }, 2000);

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  useEffect(() => {
    let cancelled = false;

    const fetchDeals = async () => {
      if (!isDealQuery) {
        setDealItems([]);
        return;
      }

      try {
        const res = await productApi.getProductsByCategory("Deals");
        const data =
          res?.data?.product || res?.data?.products || res?.data || [];

        const formatted = (Array.isArray(data) ? data : []).map((item) => ({
          title: item.name,
          spicyLevel: 5,
          description: item.description,
          image: item.image?.secure_url || item.image,
          options:
            item.variants && item.variants.length > 0
              ? item.variants.map((v) => ({
                  label: v.size.charAt(0).toUpperCase() + v.size.slice(1),
                  price: `£${v.price.toFixed(2)}`,
                }))
              : [
                  {
                    label: "Standard",
                    price: `£${item.price}`,
                  },
                ],
        }));

        if (!cancelled) {
          setDealItems(formatted);
        }
      } catch (error) {
        console.error("Error fetching deals:", error);
        if (!cancelled) {
          setDealItems([]);
        }
      }
    };

    fetchDeals();

    return () => {
      cancelled = true;
    };
  }, [isDealQuery]);

  return (
    <>
      <Restauranthero />
      <Searchmenu
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <Foodnav selectedCategory={selectedCategory} onCategorySelect={handleCategorySelect} />
      {!hasSearch && <DiscountCards />}
      {hasSearch && !isSearching && totalMatches === 0 && (
        <div className="max-w-382 mx-auto px-4 mt-10 mb-8">
          <p className="font-poppins text-[24px] md:text-[32px] font-semibold text-gray-800">
            {t("home.restaurant.noResults")}
          </p>
        </div>
      )}
      {isDealQuery && dealItems.length > 0 && (
        <section className="w-full mx-auto max-w-382 px-4 mt-8">
          <h2 className="text-3xl md:text-[44px] font-bold font-poppins mb-10">
            {t("home.restaurant.deals")}
          </h2>
          <div className="flex flex-wrap justify-center gap-8">
            {dealItems.map((item) => (
              <Foodcard
                key={item.title}
                title={item.title}
                spicyLevel={item.spicyLevel}
                description={item.description}
                image={item.image}
                options={item.options}
              />
            ))}
          </div>
        </section>
      )}
      {/* Show all products when Offers is selected */}
      {selectedCategory === "Offers" && (
        <>
          <Burgersection
            searchTerm={searchTerm}
            searchResults={searchResults}
            onResults={handleBurgerResults}
          />
          <Fries
            searchTerm={searchTerm}
            searchResults={searchResults}
            onResults={handleFriesResults}
          />
          <Colddrinks
            searchTerm={searchTerm}
            searchResults={searchResults}
            onResults={handleColddrinksResults}
          />
        </>
      )}
      {/* Show category products when not searching */}
      {selectedCategory === "Burgers" && (
        <Burgersection
          searchTerm={searchTerm}
          searchResults={searchResults}
          onResults={handleBurgerResults}
        />
      )}
      {selectedCategory === "Fries" && (
        <Fries
          searchTerm={searchTerm}
          searchResults={searchResults}
          onResults={handleFriesResults}
        />
      )}
      {selectedCategory === "Cold Drinks" && (
        <Colddrinks
          searchTerm={searchTerm}
          searchResults={searchResults}
          onResults={handleColddrinksResults}
        />
      )}
      {!["Offers", "Burgers", "Fries", "Cold Drinks"].includes(
        selectedCategory,
      ) && (
        <section className="w-full mx-auto max-w-382 px-4 mt-8">
          <div className="text-center py-16">
            <h2 className="text-3xl md:text-[44px] font-bold font-poppins mb-4 text-gray-600">
              {selectedCategory}
            </h2>
            <p className="text-xl text-gray-500 font-medium">
              {t("home.restaurant.notAvailable")}
            </p>
          </div>
        </section>
      )}
      <Contact />
      <Mapresturant />
      <Review />
      <div className="mt-31 mb-25.5">
        <PopularRestaurants text={t("home.restaurant.similarTitle")} />
      </div>
    </>
  );
};
export default Resturant;
