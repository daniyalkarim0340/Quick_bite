// utils/applyOffer.js
export const applyOffer = (price, offer) => {
  if (!offer) return price;

  if (offer.discountType === "percentage") {
    return price - (price * offer.discountValue) / 100;
  }

  if (offer.discountType === "fixed") {
    return price - offer.discountValue;
  }

  return price;
};