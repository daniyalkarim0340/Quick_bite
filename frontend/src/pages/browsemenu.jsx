import { useEffect, useMemo, useState, useCallback, useRef } from "react";
import { useTranslation } from "react-i18next";
import productApi from "../api/product";
import getProductReview from "../api/prodcutReview";
import {
  BrowseHeader,
  BrowseGrid,
  BASE_CATEGORIES,
  DEBOUNCE_MS,
  ITEMS_PER_PAGE,
  extractRating,
} from "./pagescomponents/browsemenu";

const Browsemenu = () => {
  const { t } = useTranslation();
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchInput, setSearchInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setCategory] = useState("All");
  const [currentPage, setPage] = useState(1);

  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);
  const debounceRef = useRef(null);
  const catRef = useRef(null);
  const requestIdRef = useRef(0);

  // ── Debounce search input ──────────────────────────────────────
  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setSearchTerm(searchInput.trim());
      setPage(1);
    }, DEBOUNCE_MS);
    return () => clearTimeout(debounceRef.current);
  }, [searchInput]);

  // ── Build category list ────────────────────────────────────────
  const categories = useMemo(() => {
    const normalize = (v) =>
      String(v || "")
        .toLowerCase()
        .replace(/[\s_-]/g, "");
    const seen = new Set(BASE_CATEGORIES.map(normalize));
    const extra = products
      .map((p) => p.category)
      .filter((cat) => {
        if (!cat) return false;
        const key = normalize(cat);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    return [...BASE_CATEGORIES, ...extra].slice(0, 8);
  }, [products]);

  // Scroll active pill into view
  useEffect(() => {
    if (!catRef.current) return;
    const activePill = catRef.current.querySelector("[data-active='true']");
    if (activePill)
      activePill.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [activeCategory]);

  // ── Fetch products + reviews ───────────────────────────────────
  const fetchProducts = useCallback(async () => {
    const requestId = ++requestIdRef.current;
    try {
      setLoading(true);
      setError(null);

      const params = { page: currentPage, limit: ITEMS_PER_PAGE };
      if (searchTerm) params.search = searchTerm;
      if (activeCategory !== "All") params.category = activeCategory;

      const res = await productApi.getAllProducts(params);
      const data = res?.data?.product || res?.data?.products || [];
      const count = searchTerm
        ? res?.data?.searchcount ?? res?.data?.totalProducts ?? 0
        : res?.data?.totalProducts ?? 0;

      if (requestId !== requestIdRef.current) return;

      // Build base product list (no ratings yet)
      const baseProducts = (Array.isArray(data) ? data : []).map((item) => ({
        id:          item._id,
        title:       item.name,
        description: item.description,
        image:       item.image?.secure_url || item.image,
        category:    item.category?.name || item.category || "",
        price:       item.variants?.length > 0 ? item.variants[0]?.price : item.price,
        rating:      0,
        ratingCount: 0,
      }));

      setProducts(baseProducts);
      setTotal(count);

      // Fetch reviews
      const reviewResults = await Promise.allSettled(
        baseProducts.map((p) => getProductReview.getUserReviews(p.id))
      );

      if (requestId !== requestIdRef.current) return;

      // Merge ratings
      const withRatings = baseProducts.map((p, i) => {
        const result = reviewResults[i];
        if (result.status === "fulfilled") {
          const { averageRating, ratingCount } = extractRating(result.value);
          return { ...p, rating: averageRating, ratingCount };
        }
        return p;
      });

      setProducts(withRatings);
    } catch {
      if (requestId !== requestIdRef.current) return;
      setError(t("home.browse.failedToLoad"));
    } finally {
      if (requestId === requestIdRef.current) setLoading(false);
    }
  }, [currentPage, searchTerm, activeCategory, t]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // ── Event handlers ─────────────────────────────────────────────
  const handleSearch = (e) => { setSearchInput(e.target.value); setCategory("All"); };
  const handleClear  = () => { setSearchInput(""); setSearchTerm(""); setPage(1); };
  const handleCategory = (cat) => { setCategory(cat); setSearchInput(""); setSearchTerm(""); setPage(1); };
  const handlePageChange = (p) => {
    if (p < 1 || p > totalPages) return;
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <BrowseHeader
        searchInput={searchInput}
        handleSearch={handleSearch}
        handleClear={handleClear}
        activeCategory={activeCategory}
        handleCategory={handleCategory}
        categories={categories}
        catRef={catRef}
        t={t}
      />
      <BrowseGrid
        loading={loading}
        error={error}
        products={products}
        searchTerm={searchTerm}
        activeCategory={activeCategory}
        total={total}
        currentPage={currentPage}
        totalPages={totalPages}
        handlePageChange={handlePageChange}
        t={t}
      />
    </>
  );
};

export default Browsemenu;