import { CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CodSuccessScreen = ({ trackingId }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center px-4 font-['Poppins']">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-10 max-w-md w-full text-center space-y-5">
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 size={48} className="text-[#2A9D8F]" strokeWidth={1.5} />
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-[#1F2937]">Order Placed!</h2>
          <p className="text-gray-500 text-sm mt-1">Pay the rider when your food arrives.</p>
        </div>
        {trackingId && (
          <div className="bg-[#FAFAFA] rounded-xl px-4 py-3">
            <p className="text-[13px] text-gray-500">Tracking ID</p>
            <p className="text-[18px] font-semibold text-[#2A9D8F]">{trackingId}</p>
          </div>
        )}
        <div className="space-y-3 pt-2">
          <button
            onClick={() => navigate("/track-order", { state: { trackingId } })}
            className="w-full py-3 rounded-xl bg-[#2A9D8F] text-white font-semibold text-[16px] hover:bg-[#1F7C6F] transition-colors"
          >
            Track My Order
          </button>
          <button
            onClick={() => navigate("/")}
            className="w-full py-3 rounded-xl border border-gray-200 text-gray-600 font-medium text-[15px] hover:bg-gray-50 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default CodSuccessScreen;

