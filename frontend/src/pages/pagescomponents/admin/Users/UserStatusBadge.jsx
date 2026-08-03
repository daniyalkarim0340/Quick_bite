import { ShieldOff, ShieldCheck } from "lucide-react";

const UserStatusBadge = ({ blocked, t }) =>
  blocked ? (
    <span className="inline-flex items-center gap-1 bg-red-100 text-red-600 text-xs font-semibold px-2.5 py-1 rounded-full">
      <ShieldOff size={12} /> {t("admin.users.blocked")}
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 bg-green-100 text-green-600 text-xs font-semibold px-2.5 py-1 rounded-full">
      <ShieldCheck size={12} /> {t("admin.users.active")}
    </span>
  );

export default UserStatusBadge;
