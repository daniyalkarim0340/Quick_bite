import  { useEffect, useState, useMemo } from "react";
import RatingSummary from "./Ratingsummary";
import ReviewCard from "./ReviewCard";
import Button from "../UI/Button";
import { ReviewsSkeleton } from "../reactkeleton";
import getProductReview from "../../api/prodcutReview";
const ReviewsSection = ({ productId, title = "Customer Reviews" }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filterStar, setFilterStar] = useState(0);
  const [sortBy, setSortBy] = useState("latest");

  // ── fetch ────────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!productId) return;

    let cancelled = false;

    const fetchReviews = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await getProductReview.getUserReviews(productId);

        if (!cancelled) {
          // Handle whatever shape the backend returns:
          // { data: [...] }  |  { reviews: [...] }  |  [...]  |  { data: { data: [...] } }
          const body = res.data;
          const all = Array.isArray(body)
            ? body
            : Array.isArray(body?.data)
              ? body.data
              : Array.isArray(body?.reviews)
                ? body.reviews
                : [];

          // Filter to only this product's reviews.
          // `r.product` may be a populated object { _id, name } or a plain ID string.
          const matched = all.filter((r) => {
            const id =
              typeof r.product === "object" && r.product !== null
                ? r.product._id?.toString() // populated
                : r.product?.toString(); // plain string ID

            return id === productId || r.productId?.toString() === productId;
          });

          console.log(
            "[ReviewsSection] total fetched:",
            all.length,
            "| matched:",
            matched.length,
          );
          setReviews(matched);
        }
      } catch (err) {
        console.error("[ReviewsSection] fetch error:", err);
        if (!cancelled) setError("Could not load reviews");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchReviews();
    return () => {
      cancelled = true;
    };
  }, [productId]);

  // ── derived data ─────────────────────────────────────────────────────────
  const displayed = useMemo(() => {
    const valid = reviews.filter((r) => Number(r.rating) > 0);
    const filtered =
      filterStar > 0
        ? valid.filter((r) => Math.round(r.rating) === filterStar)
        : [...valid];

    return filtered.sort((a, b) => {
      const diff = new Date(a.createdAt) - new Date(b.createdAt);
      return sortBy === "latest" ? -diff : diff;
    });
  }, [reviews, filterStar, sortBy]);

  // ── early exits ──────────────────────────────────────────────────────────
  if (loading) return <ReviewsSkeleton count={3} />;
  if (error) return <p className="text-sm text-red-400 mt-6">{error}</p>;
  if (displayed.length === 0) return null;

  // ── render ───────────────────────────────────────────────────────────────
  return (
    <div className="mt-8 flex flex-col gap-5">
      {/* Rating summary with clickable star filter */}
      <RatingSummary
        reviews={reviews}
        filterStar={filterStar}
        onFilter={setFilterStar}
      />

      {/* Controls row */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h3 className="text-lg font-bold text-stone-800">
          {title}
          {filterStar > 0 && (
            <span className="ml-2 text-sm font-normal text-orange-500">
              · {filterStar}★ only
            </span>
          )}
        </h3>

        <div className="flex items-center gap-3">
          {filterStar > 0 && (
            <Button
              type="button"
              onClick={() => setFilterStar(0)}
              className="text-xs text-orange-500 hover:underline"
            >
              Clear filter
            </Button>
          )}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="text-sm border border-stone-200 rounded-lg px-3 py-1.5 text-stone-600 bg-white focus:outline-none focus:ring-1 focus:ring-orange-300"
          >
            <option value="latest">Latest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>
      </div>

      {/* Review list */}
      {displayed.length === 0 ? (
        <div className="text-center py-10 text-stone-400 text-sm bg-white rounded-2xl border border-stone-100">
          No {filterStar}★ reviews found
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {displayed.map((review) => (
            <ReviewCard key={review._id} review={review} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ReviewsSection;
