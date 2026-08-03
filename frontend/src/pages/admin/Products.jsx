import { useEffect, useState, useMemo, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { api } from "../../api/apiinstance";
import { Plus, AlertCircle } from "lucide-react";
import { ADMINCATEGORY_PAGE_API } from "../../api/adminapis/categoryapi.jsx";
import Button from "../../Components/UI/Button";
import { ConfirmModal } from "../../Components/UI/admin/Adminshared";
import { ProductModal } from "../../Components/UI/admin/adminModals/ProdcutModal";
import productApi from "../../api/product.jsx";
import { ProductsTable, ProductsSearchBar } from "../pagescomponents/admin/Products";
import { Pagination } from "../pagescomponents/browsemenu";

const debounce = (fn, delay) => {
  let id;
  return (...args) => { clearTimeout(id); id = setTimeout(() => fn(...args), delay); };
};

const Products = () => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [totalProducts, setTotalProducts] = useState(0);
  const [modalData, setModalData] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const page = parseInt(searchParams.get("page")) || 1;
  const searchQuery = searchParams.get("search") || "";
  const sortField = searchParams.get("sortField") || "createdAt";
  const sortOrder = searchParams.get("sortOrder") || "desc";
  const limit = 10;
  const totalPages = Math.ceil(totalProducts / limit);

  const fetchCategories = async () => {
    try {
      const res = await ADMINCATEGORY_PAGE_API.getAllCategories();
      const d = res.data;
      setCategories(
        Array.isArray(d) ? d
          : Array.isArray(d?.categories) ? d.categories
          : Array.isArray(d?.data) ? d.data
          : Array.isArray(d?.data?.categories) ? d.data.categories
          : []
      );
    } catch (err) { console.error(err); }
  };

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const sort = sortOrder === "desc" ? `-${sortField}` : sortField;
      const res = await api.get(
        `products/getallproducts?page=${page}&limit=${limit}&search=${encodeURIComponent(searchQuery)}&sort=${sort}`
      );
      setProducts(res.data.product || []);
      setTotalProducts(res.data.totalProducts ?? res.data.searchcount ?? 0);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  }, [page, searchQuery, sortField, sortOrder, limit]);

  useEffect(() => { fetchCategories(); }, []);
  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const handleSearch = useMemo(() => debounce((val) => {
    setSearchParams((p) => { p.set("search", val); p.set("page", "1"); return p; });
  }, 500), [setSearchParams]);

  const handleSort = (field) => {
    setSearchParams((p) => {
      p.set("sortField", field);
      p.set("sortOrder", sortField === field && sortOrder === "asc" ? "desc" : "asc");
      return p;
    });
  };

  const openCreate = () => setModalData({ editingId: null, initialData: null });

  const openEdit = (p) => {
    let existing = [];
    if (Array.isArray(p.images) && p.images.length > 0) existing = p.images;
    else if (p.image) existing = [p.image];
    setModalData({
      editingId: p._id,
      initialData: {
        name: p.name || "", description: p.description || "",
        category: p.category?._id || p.category || "",
        price: p.price || "", stock: p.stock || "",
        images: [], existingImages: existing,
        variants: p.variants?.length > 0 ? p.variants : [{ size: "", price: "", stock: "" }],
      },
    });
  };

  const executeDelete = async () => {
    if (!deleteId) return;
    setSubmitting(true);
    try {
      await productApi.deleteProduct(deleteId);
      setDeleteId(null);
      fetchProducts();
    } finally { setSubmitting(false); }
  };

  return (
    <div className="p-8 bg-[#FAFAFA] min-h-screen font-sans text-gray-800">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-black text-gray-900">{t("admin.products.title")}</h1>
          <p className="text-sm text-gray-500 font-medium">Control your stock and pricing</p>
        </div>
        <Button onClick={openCreate}
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg transition-all">
          <Plus size={20} /> {t("admin.products.addProduct")}
        </Button>
      </div>

      <ProductsSearchBar
        searchQuery={searchQuery}
        onSearch={handleSearch}
        sortField={sortField}
        sortOrder={sortOrder}
        onSort={handleSort}
        placeholder={t("admin.products.searchPlaceholder")}
      />

      <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
        <ProductsTable products={products} loading={loading} onEdit={openEdit} onDelete={setDeleteId} />
      </div>
      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={(p) => setSearchParams((prev) => { prev.set("page", String(p)); return prev; })}
      />

      {modalData && (
        <ProductModal
          editingId={modalData.editingId}
          initialData={modalData.initialData}
          categories={categories}
          onClose={() => setModalData(null)}
          onSuccess={fetchProducts}
          t={t}
        />
      )}
      {deleteId && (
        <ConfirmModal icon={AlertCircle} iconBg="bg-red-50" iconColor="text-red-500"
          title="Delete Product?" message="This action cannot be undone."
          confirmLabel="Delete" confirmClass="bg-red-500 hover:bg-red-600 shadow-red-100"
          cancelLabel="Cancel" onConfirm={executeDelete} onCancel={() => setDeleteId(null)}
          loading={submitting} zIndex="z-[100]" />
      )}
    </div>
  );
};

export default Products;

