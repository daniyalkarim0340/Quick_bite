import { Trash2, ShieldOff, ShieldCheck, ShoppingBag } from "lucide-react";
import Button from "../../../../Components/UI/Button";
import { UserStatusBadge } from "../Users";
import OverflowMenu from "../../../../Components/UI/admin/OverflowMenu";

const UsersTable = ({ users, t, onViewOrders, onBlock, onDelete }) => (
  <div className="overflow-x-auto">
    <table className="w-full text-left border-collapse">
      <thead>
        <tr className="bg-gray-50 text-gray-600 uppercase text-xs font-bold tracking-wider">
          {[t("admin.users.name"), "Role", t("admin.users.status"), "Orders", "Joined", t("admin.users.actions")].map((h) => (
            <th key={h} className={`p-5 ${h === t("admin.users.actions") ? "text-right" : ""}`}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-100">
        {users.map((user) => (
          <tr key={user._id} className="hover:bg-orange-50/30 transition-colors">
            <td className="p-5">
              <div className="flex items-center gap-4">
                {user.profileImage?.secure_url ? (
                  <img src={user.profileImage.secure_url} alt={user.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-orange-100" />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-sm shrink-0">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                )}
                <div>
                  <p className="font-bold text-gray-800 text-sm">{user.name}</p>
                  <p className="text-xs text-gray-400">{user.email}</p>
                </div>
              </div>
            </td>
            <td className="p-5">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                user.role === "admin" ? "bg-purple-100 text-purple-600" : "bg-gray-100 text-gray-600"}`}>
                {user.role || "user"}
              </span>
            </td>
            <td className="p-5"><UserStatusBadge blocked={user.isBlocked} t={t} /></td>
            <td className="p-5">
              <Button onClick={() => onViewOrders(user)}
                className="flex items-center gap-1.5 text-sm font-semibold text-orange-500 hover:text-orange-600 hover:underline">
                <ShoppingBag size={15} /> {user.ordersCount ?? 0} {t("admin.users.title")}
              </Button>
            </td>
            <td className="p-5 text-sm text-gray-500">
              {new Date(user.createdAt).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" })}
            </td>
            <td className="p-5">
              <div className="flex justify-end">
                <OverflowMenu
                  actions={[
                    {
                      label: user.isBlocked ? "Unblock" : "Block",
                      icon:  user.isBlocked ? ShieldCheck : ShieldOff,
                      onClick: () => onBlock(user),
                      color:  user.isBlocked ? "text-green-600" : "text-yellow-600",
                    },
                    { label: "Delete", icon: Trash2, onClick: () => onDelete(user), danger: true, separator: true },
                  ]}
                />
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default UsersTable;

