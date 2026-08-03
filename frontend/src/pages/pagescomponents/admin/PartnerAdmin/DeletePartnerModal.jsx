import { Trash2 } from "lucide-react";
import Button from "../../../../Components/UI/Button";

const DeletePartnerModal = ({ isOpen, deleting, onCancel, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl p-8 text-center">
        {/* Spinner / Icon */}
        <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 bg-red-50 border-4 border-red-100">
          {deleting ? (
            <div
              style={{
                width: 36,
                height: 36,
                border: '4px solid #E63946',
                borderTopColor: '#D62839',
                borderRadius: '50%',
                animation: 'spin 0.75s linear infinite',
              }}
            />
          ) : (
            <Trash2 className="w-9 h-9 text-red-500" />
          )}
        </div>

        {/* Keyframes injected inline so animate-spin fallback works everywhere */}
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>

        <h2 className="text-xl font-bold text-gray-900">
          {deleting ? 'Deleting Partner...' : 'Delete Partner?'}
        </h2>
        <p className="text-sm text-gray-500 mt-2 leading-relaxed">
          {deleting
            ? 'Please wait while the record is permanently removed.'
            : 'This action is permanent and will remove the business from the active network.'}
        </p>

        <div className="flex gap-3 mt-8">
          <Button 
            type="button"
            onClick={onCancel}
            disabled={deleting}
            className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Cancel
          </Button>
          <Button 
            type="button"
            onClick={onConfirm}
            loading={deleting}
            className="flex-1 px-4 py-3 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 shadow-lg shadow-red-200 transition-all flex items-center justify-center gap-2"
          >
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DeletePartnerModal;

