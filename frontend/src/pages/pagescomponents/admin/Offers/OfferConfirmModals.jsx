import { Trash2, Power } from "lucide-react";
import Button from "../../../../Components/UI/Button";

export const DeleteOfferModal = ({ t, submitting, onCancel, onConfirm }) => (
  <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
    <div className="bg-white rounded-[2.5rem] w-full max-w-sm shadow-2xl p-8 text-center animate-in fade-in zoom-in duration-200">
      <div className="bg-red-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
        <Trash2 className="text-red-500" size={28} />
      </div>
      <h2 className="text-xl font-black text-gray-900 mb-2">{t("admin.offers.deleteOffer")}</h2>
      <p className="text-sm text-gray-500 font-medium mb-8">{t("admin.offers.deleteConfirm")}</p>
      <div className="flex gap-3">
        <Button type="button" onClick={onCancel} className="flex-1 px-6 py-3 rounded-xl font-bold text-gray-400 hover:bg-gray-50 transition-all">
          {t("admin.offers.cancel")}
        </Button>
        <Button type="button" onClick={onConfirm} loading={submitting}
          className="flex-1 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-red-100 transition-all flex items-center justify-center">
          {t("admin.offers.confirm")}
        </Button>
      </div>
    </div>
  </div>
);

export const ToggleActiveOfferModal = ({ t, offer, submitting, onCancel, onConfirm }) => (
  <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
    <div className="bg-white rounded-[2.5rem] w-full max-w-sm shadow-2xl p-8 text-center animate-in fade-in zoom-in duration-200">
      <div className="bg-amber-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
        <Power className="text-amber-500" size={28} />
      </div>
      <h2 className="text-xl font-black text-gray-900 mb-2">
        {offer.isActive ? t("admin.offers.deactivateOffer") : t("admin.offers.activateOffer")}
      </h2>
      <p className="text-sm text-gray-500 font-medium mb-8">
        {offer.isActive ? t("admin.offers.deactivateConfirm") : t("admin.offers.activateConfirm")}
      </p>
      <div className="flex gap-3">
        <Button type="button" onClick={onCancel} className="flex-1 px-6 py-3 rounded-xl font-bold text-gray-400 hover:bg-gray-50 transition-all">
          {t("admin.offers.cancel")}
        </Button>
        <Button type="button" onClick={onConfirm} loading={submitting}
          className="flex-1 bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-amber-100 transition-all flex items-center justify-center">
          {t("admin.offers.confirm")}
        </Button>
      </div>
    </div>
  </div>
);
