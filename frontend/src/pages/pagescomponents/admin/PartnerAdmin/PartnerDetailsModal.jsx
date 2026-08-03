import { X, MessageSquare, Info } from "lucide-react";
import Button from "../../../../Components/UI/Button";
import DetailBox from "./DetailBox";

const PartnerDetailsModal = ({ partner, onClose }) => {
  if (!partner) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-2xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Partner Details</h2>
            <p className="text-[10px] text-gray-400 font-mono uppercase mt-1 tracking-widest">
              System Record ID: {partner._id}
            </p>
          </div>
          <Button 
            type="button"
            onClick={onClose} 
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
            ariaLabel="Close"
          >
            <X size={24} />
          </Button>
        </div>

        <div className="p-8 overflow-y-auto space-y-6">
          <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
            <label className="text-xs font-bold text-blue-600 uppercase tracking-widest">
              Business Legal Name
            </label>
            <div className="text-3xl font-black text-gray-900 mt-1">{partner.businessName}</div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <DetailBox label="Primary Contact" value={partner.contactName} />
            <DetailBox label="Contact Phone" value={partner.phone} />
          </div>
          <DetailBox label="Registered Email Address" value={partner.email} full />
          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <div className="flex items-center gap-2 mb-3">
              <MessageSquare size={16} className="text-gray-400" />
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                Business Introduction
              </span>
            </div>
            <p className="text-gray-700 leading-relaxed italic text-sm">
              "{partner.message || "The partner has not provided a specific business bio or message at this time."}"
            </p>
          </div>
        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
          <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
            <Info size={14} />
            <span>Record created: {partner.createdAt ? new Date(partner.createdAt).toLocaleDateString() : 'N/A'}</span>
          </div>
          <Button 
            type="button"
            onClick={onClose}
            className="px-8 py-2.5 bg-white border border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-100 transition-all text-sm shadow-sm"
          >
            Close View
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PartnerDetailsModal;
