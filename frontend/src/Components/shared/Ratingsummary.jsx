import StarRating from "./StarRating";

const RatingSummary = ({ reviews = [], filterStar = 0, onFilter }) => {
  const total = reviews.length;
  const avg =
    total > 0
      ? (reviews.reduce((s, r) => s + r.rating, 0) / total).toFixed(1)
      : "0.0";

  const label =
    parseFloat(avg) >= 4.5
      ? "Excellent"
      : parseFloat(avg) >= 4
        ? "Very Good"
        : parseFloat(avg) >= 3
          ? "Good"
          : parseFloat(avg) >= 2
            ? "Fair"
            : "Poor";

  const rows = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => Math.round(r.rating) === star).length,
  }));

  return (
    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 bg-white rounded-2xl border border-stone-100 shadow p-5">
      {/* Left: big score */}
      <div className="flex flex-col items-center justify-center bg-orange-50 rounded-2xl px-8 py-5 shrink-0 min-w-30 gap-1">
        <span className="text-5xl font-extrabold text-orange-500 leading-none">
          {avg}
        </span>
        <StarRating rating={parseFloat(avg)} size={15} />
        <span className="text-xs font-semibold text-orange-400 uppercase tracking-wider mt-1">
          {label}
        </span>
        <span className="text-xs text-stone-400">
          {total} {total === 1 ? "review" : "reviews"}
        </span>
      </div>

      <div className="hidden sm:block w-px bg-stone-100 self-stretch" />

      {/* Right: bars */}
      <div className="flex-1 w-full flex flex-col gap-1.5 justify-center">
        {rows.map(({ star, count }) => {
          const pct = total > 0 ? Math.round((count / total) * 100) : 0;
          const active = filterStar === star;

          const barContent = (
            <>
              <span className="text-xs text-stone-500 w-5 text-right shrink-0">
                {star}★
              </span>
              <div className="flex-1 bg-stone-100 rounded-full h-2 overflow-hidden">
                <div
                  className="h-2 rounded-full bg-orange-400 transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="text-xs text-stone-400 w-5 text-right shrink-0">
                {count}
              </span>
            </>
          );

          return onFilter ? (
            <button
              type="button"
              key={star}
              onClick={() => onFilter(active ? 0 : star)}
              className={`flex items-center gap-3 rounded-lg px-2 py-1 transition-colors w-full ${
                active ? "bg-orange-50" : "hover:bg-stone-50"
              }`}
            >
              {barContent}
            </button>
          ) : (
            <div key={star} className="flex items-center gap-3 px-2 py-1">
              {barContent}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RatingSummary;
