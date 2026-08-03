import { useEffect, useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useCart } from "../context/CartContext";
import { getOfferById, checkClaimStatus, claimOffer } from "../api/offerapi";
import { useCurrency } from "../hooks/USECURRENCY.JS";
import { OfferDetailPageSkeleton } from "../Components/reactkeleton";

// ── shared ────────────────────────────────────────────────────────────────────
import getProductImages from "../Components/shared/GetProductImages";
import ReviewsSection from "../Components/shared/ReviewsSection";
import { OfferHeader, OfferCard } from "./pagescomponents/OfferDetailPage";

const OfferDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { format } = useCurrency();

  const [offer, setOffer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isClaimed, setIsClaimed] = useState(false);

  const heroProduct = offer?.products?.[0];
  const heroImages = useMemo(
    () => getProductImages(heroProduct),
    [heroProduct],
  );

  useEffect(() => {
    if (!id) return;
    const fetchData = async () => {
      try {
        setLoading(true);
        const offerRes = await getOfferById(id);
        if (offerRes?.success) setOffer(offerRes.data);
        else setError("Offer not found");

        const claimRes = await checkClaimStatus(id);
        if (claimRes?.success) setIsClaimed(claimRes.hasClaimed);
      } catch {
        setError("Failed to load data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleAddToCart = async () => {
    try {
      const product = offer?.products?.[0];
      if (!product) {
        toast.error("No products in this offer");
        return;
      }
      if (isClaimed) {
        toast.error("You have already claimed this offer");
        return;
      }

      const status = await checkClaimStatus(id);
      if (status?.hasClaimed) {
        toast.error("You have already claimed this offer");
        setIsClaimed(true);
        return;
      }

      const claimRes = await claimOffer(id);
      if (!claimRes?.success) {
        toast.error(claimRes.message || "Failed to claim offer");
        return;
      }

      setIsClaimed(true);
      addItem({
        productId: product._id,
        title: product.name,
        optionLabel: offer.title,
        price: product.originalPrice || 0,
        offerDiscount: product.discountAmount || 0,
        offerId: offer.offerId || offer._id,
        image: heroImages[0] || "",
        stock: product.stock,
      });
      toast.success("Offer claimed & added to cart!");
      navigate("/cart");
    } catch {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <OfferHeader title="Offer Detail" />

        {loading && <OfferDetailPageSkeleton count={1} />}

        {!loading && error && (
          <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-6 py-4 text-sm font-medium">
            ⚠️ {error}
          </div>
        )}

        {!loading && !error && !offer && (
          <div className="text-center py-24 text-stone-400 text-lg">
            No offer found
          </div>
        )}

        {!loading && !error && offer && (
          <OfferCard
            offer={offer}
            heroImages={heroImages}
            heroProduct={heroProduct}
            isClaimed={isClaimed}
            handleAddToCart={handleAddToCart}
            onBack={() => navigate("/special-offer")}
            format={format}
          />
        )}

        {!loading && !error && heroProduct?._id && (
          <ReviewsSection productId={heroProduct._id} />
        )}
      </div>
    </div>
  );
};

export default OfferDetailPage;
