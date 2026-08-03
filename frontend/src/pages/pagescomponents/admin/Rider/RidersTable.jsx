import Button from "../../../../Components/UI/Button";
import { AdminRowSkeleton } from "../../../../Components/reactkeleton";

const RidersTable = ({ riders, loading, onDelete }) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
    <table className="min-w-full divide-y divide-gray-200">
      <thead className="bg-gray-50">
        <tr>
          {["Applicant", "Contact Info", "Vehicle & Experience", "Availability", "Actions"].map((h) => (
            <th key={h} className={`px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase ${h === "Actions" ? "text-center" : ""}`}>
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-200">
        {loading ? (
          <AdminRowSkeleton cols={5} count={5} />
        ) : riders.length > 0 ? (
          riders.map((rider) => (
            <tr key={rider._id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-bold text-gray-900">{rider.firstName} {rider.lastName}</div>
                <div className="text-xs text-gray-400">ID: {rider._id.slice(-6)}</div>
              </td>
              <td className="px-6 py-4">
                <div className="text-sm text-gray-600 font-medium">{rider.email}</div>
                <div className="text-sm text-gray-500">{rider.phone}</div>
              </td>
              <td className="px-6 py-4">
                <span className="px-2 py-1 text-xs font-bold bg-blue-100 text-blue-700 rounded-md">{rider.vehicleType}</span>
                <div className="text-xs text-gray-500 mt-1 italic">{rider.experience}</div>
              </td>
              <td className="px-6 py-4 text-sm text-gray-600 uppercase tracking-tight">{rider.availability}</td>
              <td className="px-6 py-4 text-center">
                <Button type="button" onClick={() => onDelete(rider._id)}
                  className="text-red-500 hover:text-red-700 font-medium text-sm transition-colors border border-red-200 px-3 py-1 rounded hover:bg-red-50">
                  Delete
                </Button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="5" className="px-6 py-20 text-center text-gray-400 italic font-medium">
              No rider applications found.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);

export default RidersTable;
