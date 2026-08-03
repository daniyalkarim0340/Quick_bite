import { OffersProvider, useOffers } from "./hooks/useOffers.jsx";
import { useTranslation } from "react-i18next";
import {
  OfferHeader,
  OfferTable,
  OfferModal,
  OffersSearchBar,
  DeleteOfferModal,
  ToggleActiveOfferModal,
} from "../pagescomponents/admin/Offers";
import { Pagination } from "../pagescomponents/browsemenu";

const AdminOffersContent = () => {
  const { t } = useTranslation();
  const {
    confirmDelete,
    setConfirmDelete,
    confirmActive,
    setConfirmActive,
    executeToggleActive,
    executeDelete,
    submitting,
    page,
    totalPages,
    setPage,
  } = useOffers();

  return (
    <div className="p-8 bg-[#FAFAFA] min-h-screen font-sans text-gray-800">
      <OfferHeader />
      <OffersSearchBar />
      <OfferTable />
      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
      <OfferModal />

      {confirmDelete && (
        <DeleteOfferModal
          t={t}
          submitting={submitting}
          onCancel={() => setConfirmDelete(null)}
          onConfirm={executeDelete}
        />
      )}

      {confirmActive && (
        <ToggleActiveOfferModal
          t={t}
          offer={confirmActive}
          submitting={submitting}
          onCancel={() => setConfirmActive(null)}
          onConfirm={executeToggleActive}
        />
      )}
    </div>
  );
};

const AdminOffers = () => (
  <OffersProvider>
    <AdminOffersContent />
  </OffersProvider>
);

export default AdminOffers;

