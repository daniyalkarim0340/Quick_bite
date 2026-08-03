import React, { useCallback, useEffect, useState } from "react";
import hero from "../assets/homeassets/homehero/heroimage2.png";
import { useLocation } from "react-router-dom";
import ReviewModal from "../Components/UI/ReviewModal";
import Button from "../Components/UI/Button";
import { TrackOrderSkeleton } from "../Components/reactkeleton";
import { useAuth } from "../context/AuthContext";
import {
  TrackSearchForm,
  TrackSteps,
  TrackSummary,
  TrackItemsList,
} from "./pagescomponents/trackOrder";
import { joinTrack } from "../socket";
import { useSocket } from "../hooks/useSocket";

const STATUS_META = {
  pending: { label: "Order is pending ⏳", step: 0 },
  preparing: { label: "Your order is being prepared 🍳", step: 1 },
  out_for_delivery: { label: "Your delivery is on the way 🚚", step: 2 },
  delivered: { label: "Order delivered successfully ✅", step: 3 },
  cancelled: { label: "Order was cancelled ❌", step: -1 },
};

const TrackOrder = () => {
  const apiBaseUrl =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const incomingTrackingId = location.state?.trackingId || "";

  const [trackingId, setTrackingId] = useState(incomingTrackingId);
  const [orderDetails, setOrderDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);

  // ── Review modal state ──────────────────────────────────────────────────────
  const [reviewedItems, setReviewedItems] = useState(new Set()); // track submitted reviews
  const [reviewModal, setReviewModal] = useState({
    open: false,
    productId: null,
    productName: "",
    productImage: null,
  });

  const openReview = (item) =>
    setReviewModal({
      open: true,
      productId: item.product || item.productId || item._id,
      productName: item.name,
      productImage: item.image || null,
    });

  const closeReview = () =>
    setReviewModal((prev) => ({ ...prev, open: false }));

  const handleReviewSuccess = () => {
    setReviewedItems((prev) => new Set([...prev, reviewModal.productId]));
    closeReview();
  };

  const trackOrder = useCallback(async (rawTrackingId = trackingId) => {
    const id = String(rawTrackingId).trim().replace(/^#/, "").toUpperCase();
    if (!id) {
      setError("Please enter your Tracking ID.");
      return;
    }

    setError("");
    setLoading(true);
    setOrderDetails(null);

    try {
      const res = await fetch(`${apiBaseUrl}/orders/track/${id}`);
      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Order not found.");
        setLoading(false);
        return;
      }

      setOrderDetails(data);
      setFormSubmitted(true);
    } catch {
      setError("Cannot connect to server. Make sure backend is running.");
    } finally {
      setLoading(false);
    }
  }, [apiBaseUrl, trackingId]);

  useEffect(() => {
    if (incomingTrackingId) {
      trackOrder(incomingTrackingId);
    }
  }, [incomingTrackingId, trackOrder]);

  useEffect(() => {
    if (!orderDetails?.trackingId) return;
    joinTrack(orderDetails.trackingId);
  }, [orderDetails?.trackingId]);

  const onOrderEvent = useCallback(({ order }) => {
    if (!order?.trackingId || order.trackingId !== orderDetails?.trackingId) return;
    setOrderDetails((prev) => (prev ? { ...prev, ...order } : prev));
  }, [orderDetails?.trackingId]);
  useSocket("order:event", onOrderEvent);

  const handleReset = () => {
    setTrackingId("");
    setOrderDetails(null);
    setError("");
    setFormSubmitted(false);
    setReviewedItems(new Set());
  };

  const meta = STATUS_META[orderDetails?.status] || {
    label: orderDetails?.status,
    step: 0,
  };

  const isDelivered = orderDetails?.status === "delivered";

  return (
    <div className="bg-[#FAFAFA] flex items-start justify-center px-4 py-12 font-poppins">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        {/* Left hero */}
        <div className="hidden lg:flex flex-col gap-6 sticky top-24">
          <h2 className="text-4xl font-semibold text-[#1F2937]">
            Track Your Order
          </h2>
          <img src={hero} className="rounded-2xl shadow-xl" alt="Track order" />
        </div>

        {/* Right card */}
        <div className="bg-white rounded-3xl mt-[56px] shadow-lg p-8 lg:p-10 min-h-[600px] flex flex-col justify-start">
          {/* ── Search form ── */}
          {!formSubmitted && !loading && (
            <TrackSearchForm
              trackingId={trackingId}
              setTrackingId={setTrackingId}
              onTrack={trackOrder}
              loading={loading}
              error={error}
            />
          )}

          {/* ── Skeleton Loader ── */}
          {loading && <TrackOrderSkeleton count={1} noWrapper />}

          {/* ── Order details ── */}
          {orderDetails && !loading && (
            <div className="mt-6 space-y-6">
              <TrackSteps
                status={orderDetails.status}
                meta={meta}
              />

              <TrackSummary
                trackingId={orderDetails.trackingId}
                totalAmount={orderDetails.totalAmount}
                paymentMethod={orderDetails.paymentMethod}
                isPaid={orderDetails.isPaid}
              />

              <TrackItemsList
                items={orderDetails.items}
                isDelivered={isDelivered}
                isAuthenticated={isAuthenticated}
                reviewedItems={reviewedItems}
                onOpenReview={openReview}
              />

              {/* Delivered nudge banner */}
              {isDelivered && isAuthenticated && (
                <div
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium"
                  style={{
                    background:
                      "linear-gradient(90deg,rgba(230,57,70,0.1),rgba(230,57,70,0.05))",
                    border: "1px solid rgba(230,57,70,0.25)",
                    color: "#D62839",
                  }}
                >
                  <span className="text-xl">🎉</span>
                  <span>
                    Your order arrived! Enjoyed it? Leave a review for each item
                    above.
                  </span>
                </div>
              )}

              <Button
                onClick={handleReset}
                className="w-full border py-3 rounded-xl hover:bg-orange-500 hover:text-white transition"
              >
                Track another order
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* ── Review Modal ── */}
      <ReviewModal
        isOpen={reviewModal.open}
        onClose={closeReview}
        productId={reviewModal.productId}
        orderId={orderDetails?.id}
        productName={reviewModal.productName}
        productImage={reviewModal.productImage}
        onSuccess={handleReviewSuccess}
      />
    </div>
  );
};

export default TrackOrder;


