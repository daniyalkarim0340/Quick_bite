import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useCurrency } from "../hooks/USECURRENCY.JS";

const CartContext = createContext(null);
const STORAGE_KEY = import.meta.env.VITE_CART_STORAGE_KEY;
const FIXED_DELIVERY_FEE = 250;

const parsePrice = (value) => {
  if (typeof value === "number") return value;
  if (!value) return 0;
  const normalized = String(value).replace(/[^0-9.]/g, "");
  const parsed = parseFloat(normalized);
  return Number.isNaN(parsed) ? 0 : parsed;
};

export const CartProvider = ({ children }) => {
  const { format: formatPrice } = useCurrency();
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // localStorage may be unavailable
    }
  }, [items]);

  const addItem = ({
    productId,
    title,
    optionLabel,
    price,
    image,
    stock,
    offerId,
    offerDiscount = 0,
  }) => {
    const id = `${productId || title}__${optionLabel}`;
    const numericPrice = parsePrice(price);
    const numericDiscount = parsePrice(offerDiscount);
    const discountedPrice = Math.max(0, numericPrice - numericDiscount);
    const isSpecialOffer = Boolean(offerId);

    setItems((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        const newQty = isSpecialOffer
          ? 1
          : Math.min(existing.qty + 1, existing.stock || stock || Infinity);
        return prev.map((item) =>
          item.id === id ? { ...item, qty: newQty } : item,
        );
      }
      return [
        ...prev,
        {
          id,
          productId,
          title,
          optionLabel,
          price: discountedPrice,
          originalPrice: numericPrice,
          offerDiscount: numericDiscount,
          offerId,
          image,
          stock: stock || Infinity,
          qty: 1,
        },
      ];
    });
  };

  const removeItem = (id) =>
    setItems((prev) => prev.filter((item) => item.id !== id));

  const updateQty = (id, qty) => {
    const item = items.find((i) => i.id === id);
    if (!item) return;
    const isSpecialOffer = Boolean(item.offerId);
    const safeQty = isSpecialOffer
      ? 1
      : Math.max(1, Math.min(qty, item.stock || Infinity));
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: safeQty } : item)),
    );
  };

  const clearCart = () => setItems([]);

  const totals = useMemo(() => {
    let subtotal = 0;
    let discount = 0;

    items.forEach((item) => {
      const itemSubtotal = item.price * item.qty;
      const bulkDiscount = item.qty >= 3 ? itemSubtotal * 0.05 : 0;
      subtotal += itemSubtotal;
      discount += bulkDiscount;
    });

    const deliveryFee = subtotal > 0 ? FIXED_DELIVERY_FEE : 0;
    const total = subtotal - discount + deliveryFee;

    return {
      subtotal,
      discount,
      deliveryFee,
      total,
      formatted: {
        subtotal: formatPrice(subtotal),
        deliveryFee: formatPrice(deliveryFee),
        total: formatPrice(total),
      },
    };
  }, [items, formatPrice]);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQty,
        clearCart,
        totals,
        formatPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};
