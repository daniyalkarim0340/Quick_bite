const getProductImages = (product) => {
  const resolve = (img) =>
    typeof img === "string"
      ? img
      : img?.secure_url || img?.public_url || img?.url;

  const multiImages = Array.isArray(product?.images)
    ? product.images.map(resolve).filter(Boolean)
    : [];

  if (multiImages.length > 0) return multiImages;

  const imageFieldAsArray = Array.isArray(product?.image)
    ? product.image.map(resolve).filter(Boolean)
    : [];

  if (imageFieldAsArray.length > 0) return imageFieldAsArray;

  const fallback = resolve(product?.image);
  return fallback ? [fallback] : [];
};

export default getProductImages;
