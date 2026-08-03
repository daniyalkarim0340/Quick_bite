import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { MessageSquare } from "lucide-react";
import reviewapi from "../../api/reviewapi";
import { ReviewsSkeleton } from "../../Components/reactkeleton";
import { AdminReviewCard, DeleteReviewModal } from "../pagescomponents/admin/Reviews";

const ReviewAdmin = () => {
  const { t } = useTranslation();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const response = await reviewapi.getallreview();
      const data = response.data?.reviews || response.data || [];
      setReviews(data);
    } catch (error) {
      console.error("Error fetching reviews", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const confirmDelete = async () => {
    if (!deleteId) return;
    try {
      setSubmitting(true);
      const response = await reviewapi.deletereview(deleteId);
      if (response.data.success) {
        setReviews(reviews.filter((item) => item._id !== deleteId));
        setDeleteId(null);
      }
    } catch (error) {
      console.error("Delete error", error);
      alert(error.response?.data?.message || t("admin.reviews.failedDelete"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-8 bg-[#FAFAFA] min-h-screen font-sans text-gray-800">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-black text-gray-900">{t("admin.reviews.title")}</h1>
          <p className="text-sm text-gray-500 font-medium">{t("admin.reviews.subtitle")}</p>
        </div>
        <div className="bg-orange-50 px-4 py-2 rounded-2xl">
          <span className="text-sm font-bold text-[#E63946]">{reviews.length} {t("admin.reviews.reviews")}</span>
        </div>
      </div>

      {loading ? (
        <ReviewsSkeleton count={3} />
      ) : reviews.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
          <MessageSquare className="mx-auto text-gray-300 mb-4" size={48} />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">{t("admin.reviews.noReviews")}</h3>
          <p className="text-sm text-gray-500">{t("admin.reviews.noReviewsDesc")}</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {reviews.map((item) => (
            <AdminReviewCard key={item._id} item={item} onDelete={setDeleteId} />
          ))}
        </div>
      )}

      {deleteId && (
        <DeleteReviewModal
          t={t}
          submitting={submitting}
          onCancel={() => setDeleteId(null)}
          onConfirm={confirmDelete}
        />
      )}
    </div>
  );
};

export default ReviewAdmin;

