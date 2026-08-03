import { useState, useEffect, useRef } from "react";
import getProductReview from "../../api/prodcutReview";
import Button from "./Button";

// ─── API call ─────────────────────────────────────────────────────────────────
const submitReview = async ({ productId, orderId, rating, comment }) => {
  try {
    const { data } = await getProductReview.createReview({
      productId,
      orderId,
      rating,
      comment,
    });
    console.log(data);
    
    return data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
        error.message ||
        "Failed to submit review",
    );
  }
};

// ─── Animated star ────────────────────────────────────────────────────────────
const Star = ({
  filled,
  hovered,
  onClick,
  onMouseEnter,
  onMouseLeave,
  index,
}) => (
  <Button
    type="button"
    onClick={onClick}
    onMouseEnter={onMouseEnter}
    onMouseLeave={onMouseLeave}
    className="focus:outline-none transition-transform duration-150"
    style={{
      transform: hovered || filled ? "scale(1.18)" : "scale(1)",
      filter: hovered || filled ? "drop-shadow(0 0 6px #E6394688)" : "none",
      background: "none",
      border: "none",
      cursor: "pointer",
      padding: "2px",
    }}
    aria-label={`Rate ${index + 1} stars`}
  >
    <svg width="38" height="38" viewBox="0 0 24 24">
      <polygon
        points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
        fill={filled || hovered ? "#E63946" : "transparent"}
        stroke={filled || hovered ? "#E63946" : "#ffffff33"}
        strokeWidth="1.5"
        style={{ transition: "fill 0.15s, stroke 0.15s" }}
      />
    </svg>
  </Button>
);

// ─── Label per rating ─────────────────────────────────────────────────────────
const LABELS = ["", "Poor", "Fair", "Good", "Great", "Excellent!"];

// ─── Main Component ───────────────────────────────────────────────────────────
/**
 * ReviewModal
 *
 * Props:
 *   isOpen      – boolean
 *   onClose     – () => void
 *   productId   – string
 *   orderId     – string
 *   productName – string  (optional, shown in heading)
 *   productImage– string  (optional, shown as thumbnail)
 *   onSuccess   – (review) => void  (optional callback after submit)
 */
const ReviewModal = ({
  isOpen,
  onClose,
  productId,
  orderId,
  productName = "this product",
  productImage,
  onSuccess,
}) => {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");
  const overlayRef = useRef(null);
  const textareaRef = useRef(null);

  // reset when opened
  useEffect(() => {
    if (isOpen) {
      setRating(0);
      setHovered(0);
      setComment("");
      setStatus("idle");
      setErrorMsg("");
      setTimeout(() => textareaRef.current?.focus(), 300);
    }
  }, [isOpen]);

  // close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const handleSubmit = async () => {
    if (rating === 0) {
      setErrorMsg("Please select a star rating.");
      return;
    }
    setStatus("loading");
    setErrorMsg("");
    try {
      const result = await submitReview({
        productId,
        orderId,
        rating,
        comment,
      });
      setStatus("success");
      onSuccess?.(result.data);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message);
    }
  };

  if (!isOpen) return null;

  const activeRating = hovered || rating;

  return (
    // Overlay
    <div
      ref={overlayRef}
      onClick={(e) => e.target === overlayRef.current && onClose()}
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: "rgba(31,41,55,0.82)", backdropFilter: "blur(4px)" }}
    >
      {/* Card */}
      <div
        className="relative w-full max-w-md mx-4 rounded-2xl overflow-hidden font-poppins"
        style={{
          background: "linear-gradient(160deg, #1F2937 0%, #1F2937 100%)",
          border: "1px solid rgba(230,57,70,0.18)",
          boxShadow:
            "0 32px 64px rgba(0,0,0,0.6), 0 0 0 1px rgba(230,57,70,0.08)",
          animation: "popIn 0.28s cubic-bezier(0.34,1.56,0.64,1)",
        }}
      >
        {/* Orange top accent bar */}
        <div
          style={{
            height: "3px",
            background: "linear-gradient(90deg, #E63946, #F59E0B, #E63946)",
          }}
        />

        {/* Close button */}
        <Button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full transition-colors"
          style={{ background: "rgba(255,255,255,0.06)", color: "#ffffff88" }}
          aria-label="Close"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M1 1l12 12M13 1L1 13"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </Button>

        <div className="px-7 pt-7 pb-8">
          {/* ── Product row ── */}
          <div className="flex items-center gap-4 mb-6">
            {productImage && (
              <div
                className="w-16 h-16 rounded-xl shrink-0 overflow-hidden"
                style={{ border: "2px solid rgba(230,57,70,0.25)" }}
              >
                <img
                  src={productImage}
                  alt={productName}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div>
              <p
                className="text-xs font-medium tracking-widest uppercase mb-0.5"
                style={{ color: "#E63946" }}
              >
                Leave a review
              </p>
              <h2 className="text-white font-bold text-lg leading-snug line-clamp-2">
                {productName}
              </h2>
            </div>
          </div>

          {status === "success" ? (
            // ── Success state ──
            <div className="flex flex-col items-center py-8 gap-4">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{
                  background: "rgba(230,57,70,0.15)",
                  border: "2px solid #E63946",
                }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 13l4 4L19 7"
                    stroke="#E63946"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <p className="text-white font-bold text-xl">Thank you!</p>
              <p className="text-sm text-center" style={{ color: "#ffffff88" }}>
                Your review has been submitted successfully.
              </p>
              <Button
                onClick={onClose}
                className="mt-2 px-8 py-2.5 rounded-xl font-semibold text-sm transition-opacity hover:opacity-80"
                style={{ background: "#E63946", color: "#1F2937" }}
              >
                Done
              </Button>
            </div>
          ) : (
            <>
              {/* ── Star selector ── */}
              <div className="flex flex-col items-center gap-2 mb-6">
                <div
                  className="flex items-center gap-1"
                  onMouseLeave={() => setHovered(0)}
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      index={star - 1}
                      filled={star <= rating}
                      hovered={star <= hovered}
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHovered(star)}
                      onMouseLeave={() => {}}
                    />
                  ))}
                </div>
                <span
                  className="text-sm font-semibold tracking-wide transition-all duration-150"
                  style={{
                    color: activeRating ? "#E63946" : "#ffffff44",
                    minHeight: "20px",
                    opacity: activeRating ? 1 : 0.5,
                  }}
                >
                  {LABELS[activeRating]}
                </span>
              </div>

              {/* ── Comment textarea ── */}
              <div className="mb-5">
                <label
                  className="block text-xs font-semibold mb-2 tracking-wide"
                  style={{ color: "#ffffff66" }}
                >
                  Comment <span style={{ color: "#E63946" }}>*</span>
                </label>
                <textarea
                  ref={textareaRef}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tell us what you think..."
                  required
                  minLength={1}
                  maxLength={400}
                  rows={4}
                  className="w-full rounded-xl resize-none text-sm text-white placeholder-white/20 transition-all duration-150 focus:outline-none"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    padding: "14px 16px",
                    fontFamily: "inherit",
                    boxShadow: "inset 0 1px 3px rgba(0,0,0,0.3)",
                  }}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "rgba(230,57,70,0.5)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "rgba(255,255,255,0.1)")
                  }
                />
                <p
                  className="text-right text-xs mt-1"
                  style={{ color: "#ffffff33" }}
                >
                  {comment.length}/400
                </p>
              </div>

              {/* ── Error message ── */}
              {errorMsg && (
                <div
                  className="flex items-center gap-2 px-4 py-3 rounded-xl mb-4 text-sm"
                  style={{
                    background: "rgba(239,68,68,0.12)",
                    border: "1px solid rgba(239,68,68,0.3)",
                    color: "#E63946",
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="shrink-0"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <path
                      d="M12 8v4M12 16h.01"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                  {errorMsg}
                </div>
              )}

              {/* ── Submit button ── */}
              <Button
                onClick={handleSubmit}
                disabled={status === "loading"}
                loading={status === "loading"}
                className="w-full py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all duration-150"
                style={{
                  background:
                    status === "loading"
                      ? "rgba(230,57,70,0.4)"
                      : "linear-gradient(90deg,#E63946,#E63946)",
                  color: status === "loading" ? "#ffffff88" : "#1F2937",
                  boxShadow:
                    status !== "loading"
                      ? "0 4px 16px rgba(230,57,70,0.35)"
                      : "none",
                }}
              >
                {status === "loading" ? "Submitting…" : "Submit Review"}
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Pop-in keyframe */}
      <style>{`
        @keyframes popIn {
          from { opacity: 0; transform: scale(0.88) translateY(12px); }
          to   { opacity: 1; transform: scale(1)    translateY(0);    }
        }
      `}</style>
    </div>
  );
};

export default ReviewModal;


