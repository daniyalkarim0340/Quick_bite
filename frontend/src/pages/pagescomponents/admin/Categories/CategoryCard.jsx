import { Tag, Trash2, Pencil, PackageSearch } from "lucide-react";
import Button from "../../../../Components/UI/Button";

const CategoryCard = ({ cat, onEdit, onDelete }) => (
  <div className="p-4 border-b border-gray-100 last:border-0">
    <div className="flex items-start justify-between gap-3">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div className="w-9 h-9 rounded-xl bg-orange-100 flex items-center justify-center shrink-0">
          <Tag size={16} className="text-orange-500" />
        </div>
        <div className="min-w-0">
          <p className="font-bold text-gray-800 text-sm">{cat.name}</p>
          {cat.slug && <p className="text-xs text-gray-400 font-mono mt-0.5 truncate">/{cat.slug}</p>}
        </div>
      </div>
      <div className="flex gap-1 shrink-0">
        <Button type="button" onClick={() => onEdit(cat)}
          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
          <Pencil size={15} />
        </Button>
        <Button type="button" onClick={() => onDelete(cat)}
          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
          <Trash2 size={15} />
        </Button>
      </div>
    </div>
    <div className="mt-3 flex flex-wrap items-center gap-2 pl-12">
      <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-600 text-xs font-semibold px-2.5 py-1 rounded-full">
        <PackageSearch size={11} /> {cat.productCount ?? 0} products
      </span>
      <span className="text-xs text-gray-400">
        {new Date(cat.createdAt).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" })}
      </span>
      {cat.description && <p className="text-xs text-gray-500 w-full truncate">{cat.description}</p>}
    </div>
  </div>
);

export default CategoryCard;
