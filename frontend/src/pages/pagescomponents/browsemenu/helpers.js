export const BASE_CATEGORIES = ["All", "Pizza", "Burger", "Fries", "Colddrinks"];

export const DEBOUNCE_MS = 500;
export const ITEMS_PER_PAGE = 20;

export const extractRating = (res) => {
  const reviews = res?.data?.data || [];
  const count = res?.data?.count || reviews.length;
  const avg = reviews.length
    ? reviews.reduce((sum, r) => sum + (r.rating || 0), 0) / reviews.length
    : 0;
  return { averageRating: avg, ratingCount: count };
};
