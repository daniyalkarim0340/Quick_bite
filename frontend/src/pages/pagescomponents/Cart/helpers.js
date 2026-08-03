// Cart helpers and converters

export const FOODCARD_CATEGORIES = ["pizza"];

export const toRestaurantCard = (item) => ({
  id: item._id,
  title: item.name,
  description: item.description,
  price: item.variants?.[0]?.price || item.price,
  image: item.image?.secure_url || item.image,
  imgclass: "object-cover w-full h-full",
  isAvailable: item.variants?.some((v) => v.stock > 0) || item.stock > 0,
  rating: item.averageRating ?? item.rating ?? 0,
  ratingCount: item.numReviews ?? item.ratingCount ?? 0,
});

export const toFoodCard = (item) => ({
  id: item._id,
  title: item.name,
  spicyLevel: 5,
  description: item.description,
  image: item.image?.secure_url || item.image,
  options:
    item.variants?.length > 0
      ? item.variants.map((v) => ({
          label: v.size.charAt(0).toUpperCase() + v.size.slice(1),
          price: `GBP${v.price.toFixed(2)}`,
          amount: v.price,
          productId: item._id,
          stock: v.stock,
        }))
      : [
          {
            label: "Standard",
            price: `GBP${Number(item.price).toFixed(2)}`,
            amount: item.price,
            productId: item._id,
            stock: item.stock,
          },
        ],
});

export const parsePrice = (val) => parseFloat(String(val).replace(/[^0-9.]/g, ""));
