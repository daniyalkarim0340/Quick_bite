import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { Tag, Trash2, Pencil, Plus, PackageSearch, LayoutGrid } from "lucide-react";
import OverflowMenu from "../../Components/UI/admin/OverflowMenu";
import { ADMINCATEGORY_PAGE_API } from "../../api/adminapis/categoryapi";
import {
  StatCard, SearchBar, LoadingSpinner,
  TableEmptyState, ConfirmModal,
} from "../../Components/UI/admin/Adminshared";
import { CategoryModal } from "../../Components/UI/admin/adminModals/CategoriesModal";
import Button from "../../Components/UI/Button";
import { AdminRowSkeleton } from "../../Components/reactkeleton";
import { CategoryCard } from "../pagescomponents/admin/Categories";
import { Pagination } from "../pagescomponents/browsemenu";

const CATEGORIES_PER_PAGE = 10;

const CategoriesPage = () => {
  const { t } = useTranslation();
  const [categories, setCategories]           = useState([]);
  const [loading, setLoading]                 = useState(false);
  const [submitting, setSubmitting]           = useState(false);
  const [searchInput, setSearchInput]         = useState("");
  const [search, setSearch]                   = useState("");
  const [currentPage, setCurrentPage]         = useState(1);
  const [totalCategories, setTotalCategories] = useState(0);
  const [totalPages, setTotalPages]           = useState(1);
  const [modal, setModal]                     = useState(null);
  const [confirmDelete, setConfirmDelete]     = useState(null);

  useEffect(() => {
    const id = setTimeout(() => { setSearch(searchInput); setCurrentPage(1); }, 300);
    return () => clearTimeout(id);
  }, [searchInput]);

  const fetchCategories = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({ page: currentPage, limit: CATEGORIES_PER_PAGE });
      if (search.trim()) params.append("search", search.trim());
      const { data } = await ADMINCATEGORY_PAGE_API.getAllCategories(params.toString());
      setCategories(data?.data || []);
      if (data?.pagination) {
        setTotalCategories(data.pagination.total ?? 0);
        setTotalPages(data.pagination.totalPages ?? 1);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [currentPage, search]);

  useEffect(() => { fetchCategories(); }, [fetchCategories]);

  const getSuggestions = useCallback(async (q) => {
    const params = new URLSearchParams({ page: 1, limit: 8, search: q });
    const { data } = await ADMINCATEGORY_PAGE_API.getAllCategories(params.toString());
    return (data?.data || []).slice(0, 8).map((c) => ({
      id: c._id,
      label: c.name,
    }));
  }, []);

  const handleCreate = async (payload) => {
    await ADMINCATEGORY_PAGE_API.createCategory(payload);
    setModal(null);
    fetchCategories();
  };
  const handleUpdate = async (id, payload) => {
    await ADMINCATEGORY_PAGE_API.updateCategory(id, payload);
    setModal(null);
    fetchCategories();
  };
  const executeDelete = async () => {
    if (!confirmDelete) return;
    setSubmitting(true);
    try {
      await ADMINCATEGORY_PAGE_API.deleteCategory(confirmDelete._id);
      setConfirmDelete(null);
      fetchCategories();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 bg-gray-50 min-h-screen font-sans text-gray-900">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold flex items-center gap-3">
            <LayoutGrid className="text-orange-500" size={28} /> {t("admin.categories.title")}
          </h1>
          <p className="text-gray-500 mt-1 text-sm">Manage your product categories</p>
        </div>
        <Button type="button" onClick={() => setModal({ mode: "create" })}
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600
            text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow-md shadow-orange-100 transition-all">
          <Plus size={18} /> {t("admin.categories.addCategory")}
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <StatCard icon={LayoutGrid}    label="Total Categories" value={totalCategories}   color="bg-orange-500" />
        <StatCard icon={PackageSearch} label="Showing on Page"  value={categories.length} color="bg-blue-500" />
      </div>

      <div className="bg-white p-3 rounded-2xl shadow-sm mb-6">
        <SearchBar value={searchInput} onChange={(e) => setSearchInput(e.target.value)}
          onClear={() => { setSearchInput(""); setSearch(""); }}
          onSelect={(item) => setSearchInput(item.label)}
          getSuggestions={getSuggestions}
          placeholder={t("admin.categories.searchPlaceholder")} />
      </div>

      <div className="bg-white shadow-sm rounded-2xl overflow-hidden border border-gray-100">
        {loading ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-600 uppercase text-xs font-bold tracking-wider">
                  {[t("admin.categories.name"), t("admin.categories.description"), "Products", "Created", t("admin.categories.actions")].map((h) => (
                    <th key={h} className={`p-5 ${h === t("admin.categories.actions") ? "text-right" : ""}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <AdminRowSkeleton cols={5} count={5} />
              </tbody>
            </table>
          </div>
        ) : categories.length === 0 ? <TableEmptyState icon={Tag} message={t("admin.categories.noCategories")} />
          : (
            <>
              {/* Desktop table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 text-gray-600 uppercase text-xs font-bold tracking-wider">
                      {[t("admin.categories.name"), t("admin.categories.description"), "Products", "Created", t("admin.categories.actions")].map((h) => (
                        <th key={h} className={`p-5 ${h === t("admin.categories.actions") ? "text-right" : ""}`}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {categories.map((cat) => (
                      <tr key={cat._id} className="hover:bg-orange-50/30 transition-colors">
                        <td className="p-5">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-orange-100 flex items-center justify-center shrink-0">
                              <Tag size={16} className="text-orange-500" />
                            </div>
                            <div>
                              <p className="font-bold text-gray-800 text-sm">{cat.name}</p>
                              {cat.slug && <p className="text-xs text-gray-400 font-mono mt-0.5">/{cat.slug}</p>}
                            </div>
                          </div>
                        </td>
                        <td className="p-5 max-w-xs">
                          <p className="text-sm text-gray-500 truncate">
                            {cat.description || <span className="italic text-gray-300">No description</span>}
                          </p>
                        </td>
                        <td className="p-5">
                          <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-600 text-xs font-semibold px-2.5 py-1 rounded-full">
                            <PackageSearch size={12} /> {cat.productCount ?? 0} products
                          </span>
                        </td>
                        <td className="p-5 text-sm text-gray-500">
                          {new Date(cat.createdAt).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" })}
                        </td>
                        <td className="p-5">
                          <div className="flex justify-end">
                            <OverflowMenu
                              actions={[
                                { label: "Edit",   icon: Pencil, onClick: () => setModal({ mode: "edit", category: cat }), color: "text-blue-500" },
                                { label: "Delete", icon: Trash2, onClick: () => setConfirmDelete(cat), danger: true, separator: true },
                              ]}
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Mobile cards */}
              <div className="md:hidden divide-y divide-gray-100">
                {categories.map((cat) => (
                  <CategoryCard key={cat._id} cat={cat}
                    onEdit={(c) => setModal({ mode: "edit", category: c })}
                    onDelete={(c) => setConfirmDelete(c)} />
                ))}
              </div>
            </>
          )}
      </div>

      {!loading && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}

      {/* Modals */}
      {modal?.mode === "create" && (
        <CategoryModal mode="create" onClose={() => setModal(null)} onSave={handleCreate} t={t} />
      )}
      {modal?.mode === "edit" && (
        <CategoryModal mode="edit" category={modal.category} onClose={() => setModal(null)}
          onSave={(payload) => handleUpdate(modal.category._id, payload)} t={t} />
      )}
      {confirmDelete && (
        <ConfirmModal icon={Trash2} iconBg="bg-red-50" iconColor="text-red-500"
          title={t("admin.categories.deleteCategory")} message={t("admin.categories.deleteConfirm")}
          confirmLabel={t("admin.categories.delete")} confirmClass="bg-red-500 hover:bg-red-600 shadow-red-100"
          cancelLabel={t("admin.categories.cancel")}
          onConfirm={executeDelete} onCancel={() => setConfirmDelete(null)} loading={submitting} />
      )}
    </div>
  );
};

export default CategoriesPage;