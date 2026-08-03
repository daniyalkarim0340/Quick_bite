import { useState, useEffect, useMemo } from "react";
import Carthero from "../Components/UI/CartUI/Carthero";
import Searchmenu from "../Components/UI/Resturantui/Search-menu/menu";
import MenuSidebar, { MENU_ITEMS } from "../Components/UI/CartUI/MenuSidebar";
import Search from "../Components/UI/CartUI/search";
import PopularRestaurants from "../Components/UI/homeui/Popular-resturant/resturant";
import Contact from "../Components/UI/Resturantui/Contactresturant/contact";
import Mapresturant from "../Components/UI/Resturantui/Mapresturant/map";
import Review from "../Components/UI/Resturantui/review-section/Review";
import MyBasket from "../Components/UI/CartUI/Mybasket";
import OpenStatusBanner from "../Components/UI/CartUI/Openstatus";
import productApi from "../api/product";
import {
  SpecialOfferCard,
  CartProductSection,
  FOODCARD_CATEGORIES,
  parsePrice,
} from "./pagescomponents/Cart";

const Cart = () => {
  const [selectedCategory, setSelectedCategory] = useState("Burger");
  const [priceQuery, setPriceQuery] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [products, setProducts] = useState([]);
  const [debouncedPriceQuery, setDebouncedPriceQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [isBasketDrawerOpen, setIsBasketDrawerOpen] = useState(false);
  const priceSearchActive = Number.isFinite(
    parseFloat(debouncedPriceQuery.replace(/[^0-9.]/g, ""))
  );

  const hasSearch = useMemo(
    () => searchTerm.trim().length > 0,
    [searchTerm],
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedPriceQuery(priceQuery);
    }, 1000);
    return () => clearTimeout(timeoutId);
  }, [priceQuery]);

  // Menu search (from Searchmenu) — takes priority over category/price fetches
  useEffect(() => {
    const query = searchTerm.trim();

    if (!query) return;

    setLoading(true);
    const timeoutId = setTimeout(async () => {
      try {
        const res = await productApi.searchProducts(query);
        const data =
          res?.data?.product || res?.data?.products || res?.data || [];
        setProducts(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Search error:", err);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    }, 800);

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  useEffect(() => {
    if (hasSearch) return;

    const hasPriceInput = Number.isFinite(
      parseFloat(priceQuery.replace(/[^0-9.]/g, ""))
    );
    if (hasPriceInput) return;

    const categoryConfig = MENU_ITEMS.find((m) => m.label === selectedCategory);

    if (!categoryConfig?.available) {
      setProducts([]);
      setLoading(false);
      return;
    }

    const fetchCategory = async () => {
      setLoading(true);
      setProducts([]);
      try {
        const res = await productApi.getProductsByCategory(selectedCategory);
        const data =
          res?.data?.products || res?.data?.product || res?.data || [];
        setProducts(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Fetch error:", err);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCategory();
  }, [selectedCategory, priceQuery, hasSearch]);

  useEffect(() => {
    if (hasSearch) return;

    const val = parseFloat(debouncedPriceQuery.replace(/[^0-9.]/g, ""));
    const hasPrice = Number.isFinite(val);

    if (!hasPrice) return;

    let cancelled = false;
    const fetchAll = async () => {
      setLoading(true);
      try {
        const res = await productApi.getAllProducts();
        const data =
          res?.data?.products || res?.data?.product || res?.data || [];
        if (!cancelled) setProducts(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Fetch all products error:", err);
        if (!cancelled) setProducts([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchAll();
    return () => {
      cancelled = true;
    };
  }, [debouncedPriceQuery, hasSearch]);

  useEffect(() => {
    if (!isBasketDrawerOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isBasketDrawerOpen]);

  const maxPrice = useMemo(() => {
    const val = parseFloat(debouncedPriceQuery.replace(/[^0-9.]/g, ""));
    return isNaN(val) ? null : val;
  }, [debouncedPriceQuery]);

  const visibleProducts = useMemo(() => {
    const filtered =
      maxPrice === null
        ? products
        : products.filter((item) => {
            const price = item.variants?.[0]?.price ?? item.price;
            return parsePrice(price) <= maxPrice;
          });
    return filtered.slice(0, 8);
  }, [products, maxPrice]);

  const useFoodCard = FOODCARD_CATEGORIES.includes(selectedCategory);

  const isCategoryAvailable =
    MENU_ITEMS.find((m) => m.label === selectedCategory)?.available ?? true;

  return (
    <>
      <Carthero />
      <Searchmenu
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        title="Order from Tandoori Pizza London"
      />

      <div className="flex flex-col lg:flex-row max-w-384.75 mx-auto">
        {/* Sidebar */}
        <div className="w-full lg:w-76.75 shrink-0 order-1 px-4 lg:px-0">
          <MenuSidebar
            selectedCategory={selectedCategory}
            onCategorySelect={setSelectedCategory}
          />
          <div className="hidden lg:block">
            <SpecialOfferCard />
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 px-4 lg:pl-20 py-4 order-2">
          <Search
            classname="mb-10.25"
            title={selectedCategory}
            placeholder="Sort by pricing"
            value={priceQuery}
            onChange={(e) => setPriceQuery(e.target.value)}
          />

          <CartProductSection
            loading={loading}
            selectedCategory={selectedCategory}
            isCategoryAvailable={isCategoryAvailable}
            visibleProducts={visibleProducts}
            priceSearchActive={priceSearchActive}
            useFoodCard={useFoodCard}
          />
        </div>

        {/* Basket */}
        <div className="order-3 px-4 lg:px-0">
          <OpenStatusBanner />
          <MyBasket />
        </div>

        <div className="block lg:hidden order-4 px-4 mb-10">
          <SpecialOfferCard />
        </div>
      </div>

      {/* Mobile basket drawer */}
      {isBasketDrawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 lg:hidden overflow-y-auto"
          onClick={() => setIsBasketDrawerOpen(false)}
        >
          <div
            className="absolute right-0 top-0 min-h-full w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <MyBasket
              forceVisible
              className="h-full"
              onRequestClose={() => setIsBasketDrawerOpen(false)}
            />
          </div>
        </div>
      )}

      <Contact classname="mt-24" />
      <Mapresturant />
      <Review />
      <div className="mt-31 mb-25.5">
        <PopularRestaurants text="Similar Restaurants" />
      </div>
    </>
  );
};

export default Cart;