import { useEffect, useState, useCallback, createContext, useContext, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { api } from "../../../api/apiinstance";
import { updateOffer } from "../../../api/offerapi.jsx";
import { offerFormSchema, updateOfferFormSchema } from "../schemas/offerSchema.js";

const OffersContext = createContext(null);

export const OffersProvider = ({ children }) => {
  const value = useOffersInternal();
  return <OffersContext.Provider value={value}>{children}</OffersContext.Provider>;
};

export const useOffers = () => {
  const ctx = useContext(OffersContext);
  if (!ctx) throw new Error("useOffers must be used within OffersProvider");
  return ctx;
};

const debounce = (fn, ms) => {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
};

const DEFAULT_FORM = {
  title: "",
  description: "",
  products: [],
  categories: [],
  discountType: "percentage",
  discountValue: "",
  startTime: "",
  endTime: "",
  isActive: true,
};

const useOffersInternal = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [totalOffers, setTotalOffers] = useState(0);
  const [allProducts, setAllProducts] = useState([]);
  const [allCategories, setAllCategories] = useState([]);
  const [dropdowns, setDropdowns] = useState({ product: false, category: false });
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Elite UI: Confirmation States
  const [confirmDelete, setConfirmDelete] = useState(null); // Stores ID of offer to delete
  const [confirmActive, setConfirmActive] = useState(null); // Stores the offer object to toggle

  const resolver = editingId ? zodResolver(updateOfferFormSchema) : zodResolver(offerFormSchema);

  const { register, handleSubmit, reset, watch, setValue, setError, clearErrors, formState: { errors } } = useForm({
    defaultValues: DEFAULT_FORM,
    resolver,
    mode: "onChange",
    context: { isEditing: !!editingId },
  });

  const page = parseInt(searchParams.get("page")) || 1;
  const searchQuery = searchParams.get("search") || "";
  const sortField = searchParams.get("sortField") || "createdAt";
  const sortOrder = searchParams.get("sortOrder") || "desc";
  const limit = 8;

  const fetchOffers = useCallback(async () => {
    setLoading(true);
    try {
      const sort = sortOrder === "desc" ? `-${sortField}` : sortField;
      const { data } = await api.get(
        `/offers?page=${page}&limit=${limit}&search=${encodeURIComponent(searchQuery)}&sort=${sort}&admin=true`
      );
      setOffers(data.offers || []);
      setTotalOffers(data.totalOffers || 0);
    } catch (e) {
      console.error("Fetch error:", e);
    } finally {
      setLoading(false);
    }
  }, [page, searchQuery, sortField, sortOrder]);

  useEffect(() => { fetchOffers(); }, [fetchOffers]);

  useEffect(() => {
    const fetchRefs = async () => {
      try {
        const [pRes, cRes] = await Promise.all([
          api.get("/products/getallproducts?limit=1000"),
          api.get("/categories"),
        ]);
        const products = pRes.data?.product || pRes.data?.products || pRes.data?.data || [];
        const categories = cRes.data?.categories || cRes.data?.data || [];
        setAllProducts(products);
        setAllCategories(categories);
      } catch (err) {
        console.error("Error fetching products/categories:", err);
      }
    };
    fetchRefs();
  }, []);

  const handleSearch = useMemo(
    () => debounce((v) => setSearchParams((p) => ({ ...p, search: v, page: "1" })), 500),
    [setSearchParams]
  );

  const handleSort = (field) => {
    const newOrder = sortField === field && sortOrder === "asc" ? "desc" : "asc";
    setSearchParams((p) => ({ ...p, sortField: field, sortOrder: newOrder }));
  };

  const setPage = (p) => setSearchParams((prev) => ({ ...prev, page: String(p) }));

  const openCreate = () => {
    setEditingId(null);
    reset(DEFAULT_FORM);
    setDropdowns({ product: false, category: false });
    setShowModal(true);
  };

  const openEdit = (offer) => {
    setEditingId(offer.offerId);
    reset({
      title: offer.title,
      description: offer.description || "",
      products: offer.products?.map((p) => p._id || p) || [],
      categories: offer.categories?.map((c) => c._id || c) || [],
      discountType: offer.discountType,
      discountValue: offer.discountValue,
      startTime: offer.validFrom ? new Date(offer.validFrom).toISOString().slice(0, 16) : "",
      endTime: offer.validUntil ? new Date(offer.validUntil).toISOString().slice(0, 16) : "",
      isActive: offer.isActive,
    });
    setDropdowns({ product: false, category: false });
    setShowModal(true);
  };

  const toggleDropdown = (key) => {
    setDropdowns((d) => ({ product: key === "product" ? !d.product : false, category: key === "category" ? !d.category : false }));
  };

  const toggleProduct = (id) => {
    const curr = watch("products") || [];
    setValue("products", curr.includes(id) ? curr.filter((x) => x !== id) : [...curr, id]);
  };

  const toggleCategory = (id) => {
    const currCats = watch("categories") || [];
    const newCats = currCats.includes(id) ? currCats.filter((x) => x !== id) : [...currCats, id];
    const currProds = watch("products") || [];
    const filteredProds = currProds.filter((pid) => {
      const prod = allProducts.find((p) => p._id === pid);
      return prod && newCats.includes(prod.category?._id || prod.category);
    });
    setValue("categories", newCats);
    setValue("products", filteredProds);
  };

  // Logic: Professional Toggle Active (API Call)
  const executeToggleActive = async () => {
    if (!confirmActive) return;
    setLoading(true);
    try {
      await updateOffer(confirmActive.offerId, { isActive: !confirmActive.isActive });
      setConfirmActive(null);
      await fetchOffers();
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  // Logic: Professional Delete (API Call)
  const executeDelete = async () => {
    if (!confirmDelete) return;
    setLoading(true);
    try {
      await api.delete(`/offers/${confirmDelete}`);
      setConfirmDelete(null);
      await fetchOffers();
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    clearErrors();
    setSubmitting(true);
    try {
      const payload = {
        ...data,
        discountValue: Number(data.discountValue),
        startTime: new Date(data.startTime).toISOString(),
        endTime: new Date(data.endTime).toISOString(),
      };
      if (editingId) {
        await api.put(`/offers/${editingId}`, payload);
      } else {
        await api.post("/offers", payload);
      }
      setShowModal(false);
      await fetchOffers();
    } catch (e) {
      const backendErrors = e.response?.data?.errors || e.response?.data?.error;
      if (backendErrors && typeof backendErrors === "object") {
        Object.entries(backendErrors).forEach(([field, message]) => {
          setError(field, { type: "server", message: Array.isArray(message) ? message[0] : message });
        });
      } else {
        setError("root", { type: "server", message: e.response?.data?.message || "Operation failed" });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return {
    offers,
    loading,
    submitting,
    totalOffers,
    allProducts,
    allCategories,
    dropdowns,
    showModal,
    setShowModal,
    editingId,
    confirmDelete,      // New
    setConfirmDelete,   // New
    confirmActive,      // New
    setConfirmActive,   // New
    executeToggleActive,// New
    executeDelete,      // New
    page,
    limit,
    sortField,
    sortOrder,
    searchQuery,
    handleSearch,
    handleSort,
    setPage,
    openCreate,
    openEdit,
    toggleDropdown,
    toggleProduct,
    toggleCategory,
    onSubmit,
    register,
    handleSubmit,
    watch,
    errors,
    totalPages: Math.ceil(totalOffers / limit) || 1,
  };
};