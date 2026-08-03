import { Edit2, Trash2 } from "lucide-react";
import { AdminRowSkeleton } from "../../../../Components/reactkeleton";
import OverflowMenu from "../../../../Components/UI/admin/OverflowMenu";

const ProductsTable = ({ products, loading, onEdit, onDelete }) => (
  <table className="w-full text-left">
      <thead className="bg-gray-50/50 border-b border-gray-100">
        <tr>
          {["Product", "Category", "Price", "Stock", "Actions"].map((h) => (
            <th key={h} className={`p-5 text-[11px] font-black uppercase text-gray-400 ${h === "Actions" ? "text-right" : ""}`}>
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-50">
        {loading ? (
          <AdminRowSkeleton cols={5} count={5} />
        ) : products.map((p) => (
          <tr key={p._id} className="hover:bg-orange-50/20 transition-all">
            <td className="p-5 flex items-center gap-4">
              <img src={p.images?.[0]?.secure_url || p.image?.secure_url}
                className="w-12 h-12 rounded-xl object-cover bg-gray-100" alt={p.name} />
              <span className="font-bold text-sm text-gray-900">{p.name}</span>
            </td>
            <td className="p-5">
              <span className="text-[10px] font-black uppercase text-gray-500">
                {p.category?.name || p.category}
              </span>
            </td>
            <td className="p-5 font-bold text-sm text-gray-900">
              Rs. {Number(p.price || 0).toLocaleString()}
            </td>
            <td className="p-5">
              <span className={`text-[10px] font-black ${p.stock < 10 ? "text-red-500" : "text-green-600"}`}>
                {p.stock ?? 0} Qty
              </span>
            </td>
            <td className="p-5 text-right">
              <div className="flex justify-end">
                <OverflowMenu
                  actions={[
                    { label: "Edit",   icon: Edit2, onClick: () => onEdit(p),      color: "text-blue-500"  },
                    { label: "Delete", icon: Trash2, onClick: () => onDelete(p._id), danger: true, separator: true },
                  ]}
                />
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
);

export default ProductsTable;
