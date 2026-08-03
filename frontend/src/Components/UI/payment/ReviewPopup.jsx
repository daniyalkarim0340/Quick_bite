import { useState } from "react";
import reviewapi from "../../../api/reviewapi";
import Button from "../Button";


const ReviewPopup = ({ isOpen, onClose }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setGeneralError("");
    setSuccessMessage("");

    if (rating === 0) {
      setErrors((prev) => ({ ...prev, rating: "Please select a rating" }));
      return;
    }

    setSubmitting(true);

    try {
      await reviewapi.createreview({
        rating,
        comment: comment.trim() || "Great experience!",
      });
      setSuccessMessage("Review submitted successfully!");
      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (err) {
      // Try to extract backend validation errors
      let backendErrors = {};
      let backendGeneral = "Failed to submit review. Please try again.";
      if (err.response && err.response.data) {
        if (err.response.data.errors) {
          backendErrors = err.response.data.errors;
        }
        if (err.response.data.message) {
          backendGeneral = err.response.data.message;
        }
      }
      setErrors(backendErrors);
      setGeneralError(backendGeneral);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSkip = () => {
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          Rate Your Experience
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          How was your order? Your feedback helps us improve.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Success message */}
          {successMessage && (
            <div className="bg-green-100 text-green-700 px-4 py-3 rounded-lg text-sm mb-2">
              {successMessage}
            </div>
          )}
          {/* General backend error */}
          {generalError && (
            <div className="text-red-600 text-sm mb-2">{generalError}</div>
          )}
          {/* Rating Stars */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rating
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="text-3xl transition-transform hover:scale-110"
                >
                  {star <= rating ? "⭐" : "☆"}
                </Button>
              ))}
            </div>
            {errors.rating && (
              <div className="text-red-600 text-xs mt-1">{errors.rating}</div>
            )}
          </div>

          {/* Comment */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Comment (Optional)
            </label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience..."
              rows="3"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl outline-none focus:border-[#E63946] resize-none"
            />
            {errors.comment && (
              <div className="text-red-600 text-xs mt-1">{errors.comment}</div>
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              onClick={handleSkip}
              className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition"
            >
              Skip
            </Button>
            <Button
              type="submit"
              disabled={submitting}
              loading={submitting}
              className="flex-1 py-3 rounded-xl bg-[#E63946] text-white font-semibold hover:bg-[#D62839] transition disabled:bg-[#E63946]/60 disabled:cursor-not-allowed"
            >
              {submitting ? "Submitting..." : "Submit Review"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReviewPopup;

