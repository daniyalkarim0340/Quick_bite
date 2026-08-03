import React, { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { getOffers } from "../api/offerapi";
import {
  OfferGridSkeleton,
  OfferProductCard,
  SpecialOfferHeader,
  SpecialOfferFooter,
} from "./pagescomponents/specialOffer";

const SpecialOffer = () => {
  const [offerProducts, setOfferProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDeals = async () => {
      try {
        const data = await getOffers();
        if (data?.success && data.offers) {
          const products = data.offers.flatMap((offer) =>
            offer.products?.map((product) => ({
              ...product,
              offerId: offer.offerId,
              offerTitle: offer.title,
              offerExpiry: offer.validUntil,
              discountType: offer.discountType,
              discountValue: offer.discountValue,
            })) || []
          );
          setOfferProducts(products);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDeals();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-white text-gray-900">
      <SpecialOfferHeader loading={loading} offerCount={offerProducts?.length} />

      <main className="flex-grow w-full max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {loading ? (
            <OfferGridSkeleton />
          ) : (
            <AnimatePresence>
              {offerProducts?.map((product, index) => (
                <OfferProductCard
                  key={product._id}
                  product={product}
                  index={index}
                  onClaim={(offerId) => navigate(`/offer/${offerId}`)}
                />
              ))}
            </AnimatePresence>
          )}
        </div>
      </main>

      <SpecialOfferFooter />
    </div>
  );
};

export default SpecialOffer;
