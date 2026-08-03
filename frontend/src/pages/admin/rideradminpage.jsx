import { useCallback, useEffect, useState } from "react";
import { Rideradmin } from "../../api/adminapis/riderapi";
import { RidersTable, DeleteRiderModal, NotificationToast } from "../pagescomponents/admin/Rider";

function RiderAdminPage() {
  const [riders, setRiders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const showNotification = (msg, type) => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const fetchRiders = useCallback(async () => {
    try {
      setLoading(true);
      const data = await Rideradmin.GetAllRiders();
      setRiders(data);
    } catch {
      showNotification("Failed to load riders.", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRiders();
  }, [fetchRiders]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await Rideradmin.DeleteRider(deleteId);
      setRiders(riders.filter((r) => r._id !== deleteId));
      setDeleting(false);
      setDeleteId(null);
      showNotification("Rider application removed.", "success");
    } catch {
      setDeleting(false);
      setDeleteId(null);
      showNotification("Error deleting rider.", "error");
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Rider Admin Panel</h1>
            <p className="text-gray-600 mt-1">Review and manage rider recruitment applications.</p>
          </div>
          <div className="text-sm text-gray-500 font-medium">Total Applications: {riders.length}</div>
        </header>

        <NotificationToast notification={notification} />
        <RidersTable riders={riders} loading={loading} onDelete={setDeleteId} />
      </div>

      {deleteId && (
        <DeleteRiderModal deleting={deleting} onCancel={() => setDeleteId(null)} onConfirm={handleDelete} />
      )}
    </div>
  );
}

export default RiderAdminPage;
