import { AlertCircle } from "lucide-react";
import Button from "../../../../Components/UI/Button";

const DeleteConfirmModal = ({ isOpen, onCancel, onConfirm, submitting, t }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-[70] flex items-center justify-center p-4">
      <div className="bg-white rounded-[2rem] w-full max-w-sm shadow-2xl p-8 text-center animate-in fade-in zoom-in duration-200">
        <div className="bg-red-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <AlertCircle className="text-red-500" size={28} />
        </div>
        <h2 className="text-xl font-black text-gray-900 mb-2">{t("admin.users.deleteUser")}</h2>
        <p className="text-sm text-gray-500 font-medium mb-8">
          {t("admin.users.deleteConfirm")}
        </p>
        <div className="flex gap-3">
          <Button onClick={onCancel} className="flex-1 px-6 py-3 rounded-xl font-bold text-gray-400 hover:bg-gray-50 transition-all">{t("admin.users.cancel")}</Button>
          <Button onClick={onConfirm} loading={submitting} className="flex-1 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-red-100 transition-all flex items-center justify-center">
            {t("admin.users.delete")}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;
