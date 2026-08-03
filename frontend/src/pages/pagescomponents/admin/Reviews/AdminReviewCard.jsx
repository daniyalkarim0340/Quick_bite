import { Star, Trash2 } from "lucide-react";
import Button from "../../../../Components/UI/Button";

const AdminReviewCard = ({ item, onDelete }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
    <div className="flex gap-4">
      <div className="flex-shrink-0">
        {item.user?.profileImage?.public_url || item.userImage ? (
          <img
            src={item.user?.profileImage?.public_url || item.userImage}
            alt={item.user?.name || item.userName || "User"}
            className="w-12 h-12 rounded-full object-cover border-2 border-orange-100"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#E63946] to-[#D62839] flex items-center justify-center text-white font-bold">
            {(item.userName || item.user?.name || "Guest").charAt(0).toUpperCase()}
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h4 className="font-bold text-gray-900">{item.userName || item.user?.name || "Guest"}</h4>
            <p className="text-xs text-gray-400">{item.location || "Unknown Location"}</p>
          </div>
          <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
            <Star className="text-yellow-400 fill-yellow-400" size={16} />
            <span className="font-bold text-yellow-600">{item.rating}</span>
          </div>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">{item.comment}</p>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <span>{new Date(item.createdAt || item.reviewDate).toLocaleDateString()}</span>
        </div>
      </div>

      <div className="flex-shrink-0">
        <Button
          type="button"
          onClick={() => onDelete(item._id)}
          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
          title="Delete Review"
        >
          <Trash2 size={18} />
        </Button>
      </div>
    </div>
  </div>
);

export default AdminReviewCard;

