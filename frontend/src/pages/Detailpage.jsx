import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import { useCurrency } from "../hooks/USECURRENCY.JS";
import toast from "react-hot-toast";
import productApi from "../api/product";
import getProductReview from "../api/prodcutReview";
import { useCart } from "../context/CartContext";
import { DetailPageSkeleton } from "../Components/reactkeleton";

// ── shared ────────────────────────────────────────────────────────────────────
import getProductImages from "../Components/shared/GetProductImages";
import ReviewsSection from "../Components/shared/ReviewsSection";
import { DetailHeader, ProductCard } from "./pagescomponents/Detailpage";

const Detailpage = () => {
    const { t } = useTranslation();
    const { id } = useParams();
    const navigate = useNavigate();
    const { addItem } = useCart();
    const { format } = useCurrency();

    const [product, setProduct]                 = useState(null);
    const [loading, setLoading]                 = useState(true);
    const [error, setError]                     = useState(null);
    const [selectedVariant, setSelectedVariant] = useState(null);
    const [quickRating, setQuickRating]         = useState(null);

    const categoryLabel =
        typeof product?.category === "object"
            ? product?.category?.name
            : product?.category;

    const productImages = getProductImages(product);

    useEffect(() => {
        if (!id) return;
        const fetchProduct = async () => {
            try {
                setLoading(true);
                setError(null);
                const res = await productApi.getProductById(id);
                const data = res?.data?.product || null;
                setProduct(data);
                if (data?.variants?.length > 0) setSelectedVariant(data.variants[0]);
            } catch {
                setError(t("home.detail.failedToLoad"));
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id, t]);

    useEffect(() => {
        if (!id) return;
        const fetchQuickRating = async () => {
            try {
                const res = await getProductReview.getUserReviews(id);
                const reviews = res?.data?.data || [];
                if (!reviews.length) return;
                const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
                setQuickRating({ avg, count: res?.data?.count || reviews.length });
            } catch {
                // non-critical — silent fail
            }
        };
        fetchQuickRating();
    }, [id]);

    const handleAddToCart = () => {
        addItem({
            productId:   product._id,
            title:       product.name,
            optionLabel: selectedVariant?.size || "Standard",
            price:       selectedVariant?.price ?? product.price,
            image:       productImages[0] || "",
            stock:       selectedVariant?.stock ?? product.stock,
        });
        toast.success(t("home.detail.addedToCart"));
        setTimeout(() => navigate("/cart"), 1000);
    };

    return (
        <div className="min-h-screen bg-stone-50 py-8 px-4">
            <div className="max-w-5xl mx-auto">
                <DetailHeader title={t("home.detail.title")} id={id} />

                {loading && <DetailPageSkeleton count={1} />}

                {!loading && error && (
                    <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-6 py-4 text-sm font-medium">
                        ⚠️ {error}
                    </div>
                )}

                {!loading && !error && !product && (
                    <div className="text-center py-24 text-stone-400 text-lg">
                        {t("home.detail.noProductFound")}
                    </div>
                )}

                {!loading && !error && product && (
                    <ProductCard
                        product={product}
                        selectedVariant={selectedVariant}
                        setSelectedVariant={setSelectedVariant}
                        categoryLabel={categoryLabel}
                        productImages={productImages}
                        quickRating={quickRating}
                        format={format}
                        onBack={() => navigate("/restaurant")}
                        onAddToCart={handleAddToCart}
                        t={t}
                    />
                )}

                {!loading && !error && product && (
                    <ReviewsSection productId={id} />
                )}
            </div>
        </div>
    );
};

export default Detailpage;
