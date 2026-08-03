import Button from "../../../../Components/UI/Button";

const DeleteRiderModal = ({ deleting, onCancel, onConfirm }) => (
  <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
    <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full text-center">
      <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5 bg-red-50 border-4 border-red-100">
        {deleting ? (
          <div
            style={{
              width: 32,
              height: 32,
              border: "4px solid #E63946",
              borderTopColor: "#D62839",
              borderRadius: "50%",
              animation: "spin 0.75s linear infinite",
            }}
          />
        ) : (
          <span className="text-2xl">⚠️</span>
        )}
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>

      <h3 className="text-lg font-bold text-gray-900">{deleting ? "Deleting Rider..." : "Are you sure?"}</h3>
      <p className="text-sm text-gray-500 mt-2">
        {deleting
          ? "Please wait while the record is being permanently removed."
          : "This will permanently remove the rider's application. You cannot undo this."}
      </p>

      <div className="flex gap-3 mt-6">
        <Button type="button" onClick={onCancel} disabled={deleting}
          className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
          Cancel
        </Button>
        <Button type="button" onClick={onConfirm} loading={deleting}
          className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors shadow-lg shadow-red-200 flex items-center justify-center gap-2">
          Delete Now
        </Button>
      </div>
    </div>
  </div>
);

export default DeleteRiderModal;

