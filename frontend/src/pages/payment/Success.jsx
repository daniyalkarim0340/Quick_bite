import { useEffect, useState, useCallback } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import ReviewPopup from "../../Components/UI/payment/ReviewPopup";
import Button from "../../Components/UI/Button";
import { joinTrack } from "../../socket";
import { useSocket } from "../../hooks/useSocket";

const STEPS = [
  { key: "paid", label: "Paid", min: 0 },
  { key: "preparing", label: "Preparing", min: 1 },
  { key: "out_for_delivery", label: "On the way", min: 2 },
  { key: "delivered", label: "Delivered", min: 3 },
];

const STATUS_STEP = {
  pending: 0,
  preparing: 1,
  out_for_delivery: 2,
  delivered: 3,
};

const Success = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const redirectStatus = searchParams.get("redirect_status");
  const trackingId = searchParams.get("trackingId") || "";
  const status =
    redirectStatus === "succeeded" ? "success" : redirectStatus ? "failed" : "loading";
  const [showReviewPopup, setShowReviewPopup] = useState(false);
  const [orderStatus, setOrderStatus] = useState("preparing");

  useEffect(() => {
    if (redirectStatus !== "succeeded") return;
    const timer = setTimeout(() => setShowReviewPopup(true), 1000);
    return () => clearTimeout(timer);
  }, [redirectStatus]);

  useEffect(() => {
    if (!trackingId) return;
    joinTrack(trackingId);
  }, [trackingId]);

  const onOrderEvent = useCallback(({ order }) => {
    if (order?.trackingId === trackingId && order.status) setOrderStatus(order.status);
  }, [trackingId]);
  useSocket("order:event", onOrderEvent);

  const step = STATUS_STEP[orderStatus] ?? 1;

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#E63946] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (status === "failed") {
    return (
      <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-10 max-w-sm w-full text-center">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-5">
            <svg className="w-7 h-7 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Payment Failed</h2>
          <p className="text-sm text-gray-400 mb-7">Something went wrong. You were not charged.</p>
          <Button type="button" onClick={() => navigate(-1)}
            className="w-full py-3 rounded-xl bg-[#E63946] text-white text-sm font-semibold hover:bg-[#D62839] transition">
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-10 max-w-sm w-full text-center">
        <div className="w-20 h-20 mx-auto mb-6">
          <svg viewBox="0 0 52 52" className="w-full h-full">
            <circle cx="26" cy="26" r="25" fill="none" stroke="#E63946" strokeWidth="2"
              strokeDasharray="157" strokeDashoffset="157" style={{ animation: "drawCircle 0.5s ease forwards" }} />
            <path fill="none" d="M14 27l7 7 16-16" stroke="#E63946" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round" strokeDasharray="30" strokeDashoffset="30"
              style={{ animation: "drawCheck 0.4s ease 0.5s forwards" }} />
          </svg>
        </div>

        <h2 className="text-xl font-semibold text-gray-800 mb-2">Order Confirmed!</h2>
        <p className="text-sm text-gray-400 mb-8">Your payment was successful and your food is being prepared</p>

        <div className="flex items-center justify-center gap-0 mb-8">
          {STEPS.map((s, i) => {
            const active = step >= s.min;
            return (
              <div key={s.key} className="flex items-center">
                {i > 0 && <div className={`h-[2px] w-8 mb-3.5 ${step >= s.min ? "bg-[#E63946]" : "bg-gray-200"}`} />}
                <div className="flex flex-col items-center gap-1.5">
                  <div className={`w-3 h-3 rounded-full ${active ? "bg-[#E63946]" : "border-2 border-gray-300 bg-white"}`} />
                  <span className={`text-[10px] font-medium ${active ? "text-[#E63946] font-semibold" : "text-gray-400"}`}>
                    {s.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {trackingId && (
          <p className="text-xs text-gray-400 mb-4">Tracking: <span className="font-semibold text-gray-600">{trackingId}</span></p>
        )}

        <div className="flex items-center justify-center gap-1.5 text-xs text-gray-400 mb-7 font-medium">
          <span className="w-2 h-2 rounded-full bg-green-400 inline-block animate-pulse" />
          Live updates enabled
        </div>

        <div className="flex flex-col gap-2">
          {trackingId && (
            <Button type="button" onClick={() => navigate("/track-order", { state: { trackingId } })}
              className="w-full py-3 rounded-xl border border-[#E63946] text-[#E63946] text-sm font-semibold hover:bg-orange-50 transition">
              Track Order
            </Button>
          )}
          <Button type="button" onClick={() => navigate("/")}
            className="w-full py-3 rounded-xl bg-[#E63946] text-white text-sm font-semibold hover:bg-[#D62839] transition">
            Back to Home
          </Button>
        </div>
      </div>

      <style>{`
        @keyframes drawCircle { to { stroke-dashoffset: 0; } }
        @keyframes drawCheck { to { stroke-dashoffset: 0; } }
      `}</style>

      <ReviewPopup isOpen={showReviewPopup} onClose={() => setShowReviewPopup(false)} />
    </div>
  );
};

export default Success;

