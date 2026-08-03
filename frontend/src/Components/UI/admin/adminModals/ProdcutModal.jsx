// ─────────────────────────────────────────────
// ProductModal.jsx
// Props: editingId, initialData, categories, onClose, onSuccess, t
// ─────────────────────────────────────────────
import { useState } from "react";
import { Loader2, Plus, Trash2, X } from "lucide-react";
import Button from "../../Button";
import Input from "../../Input";
import productApi from "../../../../api/product.jsx";

const EMPTY = {
  name: "", description: "", category: "", price: "", stock: "",
  images: [], existingImages: [],
  variants: [{ size: "", price: "", stock: "" }],
};

export const ProductModal = ({ editingId, initialData, categories, onClose, onSuccess, t }) => {
  const [product,    setProduct]    = useState(initialData || EMPTY);
  const [submitting, setSubmitting] = useState(false);

  const handleVariantChange = (i, field, value) => {
    const v = [...product.variants];
    v[i][field] = value;
    setProduct({ ...product, variants: v });
  };

  const addVariant    = () => setProduct({ ...product, variants: [...product.variants, { size: "", price: "", stock: "" }] });
  const removeVariant = (i) => setProduct({ ...product, variants: product.variants.filter((_, idx) => idx !== i) });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("name",           product.name);
      fd.append("description",    product.description);
      fd.append("category",       product.category);
      fd.append("price",          product.price);
      fd.append("stock",          product.stock);
      fd.append("variants",       JSON.stringify(product.variants));
      fd.append("existingImages", JSON.stringify(product.existingImages || []));
      product.images.forEach((img) => { if (img instanceof File) fd.append("images", img); });

      if (editingId) await productApi.updateProduct(editingId, fd);
      else           await productApi.createProduct(fd);

      onSuccess?.();
      onClose();
    } catch (err) {
      console.error("ProductModal submit error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-[2.5rem] w-full max-w-4xl shadow-2xl overflow-hidden animate-in zoom-in duration-200">
        {/* Header */}
        <div className="px-8 py-6 border-b flex justify-between items-center bg-gray-50">
          <h2 className="text-xl font-black text-gray-900">
            {editingId ? t("admin.products.editProduct") : t("admin.products.addProduct")}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left — core fields */}
            <div className="space-y-4">
              <Input
                placeholder={t("admin.products.name")}
                required
                value={product.name}
                onChange={(e) => setProduct({ ...product, name: e.target.value })}
              />
              <textarea placeholder={t("admin.products.description")} rows={4} required
                className="w-full bg-gray-50/50 rounded-2xl px-5 py-3.5 outline-none border border-gray-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 focus:bg-white transition-all text-sm resize-none"
                value={product.description} onChange={(e) => setProduct({ ...product, description: e.target.value })} />
              <div className="grid grid-cols-2 gap-4">
                <Input
                  type="number"
                  placeholder="Price"
                  value={product.price}
                  onChange={(e) => setProduct({ ...product, price: e.target.value })}
                />
                <Input
                  type="number"
                  placeholder="Stock"
                  value={product.stock}
                  onChange={(e) => setProduct({ ...product, stock: e.target.value })}
                />
              </div>
              <select required
                className="w-full bg-gray-50/50 rounded-2xl px-5 py-3.5 outline-none border border-gray-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 focus:bg-white transition-all text-sm appearance-none cursor-pointer"
                value={product.category} onChange={(e) => setProduct({ ...product, category: e.target.value })}>
                <option value="" disabled>Select Category</option>
                {categories.map((cat) => <option key={cat._id} value={cat._id}>{cat.name}</option>)}
              </select>
            </div>

            {/* Right — variants + images */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black uppercase text-gray-400">Variants</span>
                <button type="button" onClick={addVariant}
                  className="text-[10px] font-bold text-orange-500 hover:text-orange-600 transition-colors">+ Add Variant</button>
              </div>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                {product.variants.map((v, i) => (
                  <div key={i} className="flex gap-2 bg-gray-50 p-2 rounded-2xl border border-gray-100 items-center">
                    <Input
                      placeholder="Size"
                      inputClassName="!py-2 !px-3 !rounded-xl !bg-white"
                      value={v.size}
                      onChange={(e) => handleVariantChange(i, "size", e.target.value)}
                    />
                    <Input
                      placeholder="Price"
                      type="number"
                      inputClassName="!py-2 !px-3 !rounded-xl !bg-white"
                      value={v.price}
                      onChange={(e) => handleVariantChange(i, "price", e.target.value)}
                    />
                    <Input
                      placeholder="Stock"
                      type="number"
                      inputClassName="!py-2 !px-3 !rounded-xl !bg-white"
                      value={v.stock}
                      onChange={(e) => handleVariantChange(i, "stock", e.target.value)}
                    />
                    {product.variants.length > 1 && (
                      <button type="button" onClick={() => removeVariant(i)} className="text-red-400 hover:text-red-600 transition-colors p-1">
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <span className="text-[10px] font-black uppercase text-gray-400 block mt-4">Images (Max 3)</span>
              <div className="grid grid-cols-4 gap-2">
                {product.existingImages.map((img, i) => (
                  <div key={`ex-${i}`} className="relative aspect-square rounded-xl overflow-hidden border">
                    <img src={img.secure_url || img} className="w-full h-full object-cover" alt="" />
                    <button type="button"
                      onClick={() => setProduct(p => ({ ...p, existingImages: p.existingImages.filter((_, idx) => idx !== i) }))}
                      className="absolute top-1 right-1 bg-red-500 text-white p-0.5 rounded">
                      <X size={10} />
                    </button>
                  </div>
                ))}
                {product.images.map((img, i) => (
                  <div key={`new-${i}`} className="relative aspect-square rounded-xl overflow-hidden border-2 border-orange-200">
                    <img src={URL.createObjectURL(img)} className="w-full h-full object-cover" alt="" />
                    <button type="button"
                      onClick={() => setProduct(p => ({ ...p, images: p.images.filter((_, idx) => idx !== i) }))}
                      className="absolute top-1 right-1 bg-red-500 text-white p-0.5 rounded">
                      <X size={10} />
                    </button>
                  </div>
                ))}
                {(product.existingImages.length + product.images.length) < 3 && (
                  <label className="aspect-square border-2 border-dashed border-gray-200 rounded-xl
                    flex items-center justify-center cursor-pointer hover:bg-orange-50 transition-all">
                    <input type="file" multiple className="hidden" onChange={(e) => {
                      const files = Array.from(e.target.files || []);
                      if (product.existingImages.length + product.images.length + files.length > 3)
                        return alert("Max 3 images");
                      setProduct(p => ({ ...p, images: [...p.images, ...files] }));
                    }} />
                    <Plus size={20} className="text-gray-300" />
                  </label>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8">
            <Button type="submit" disabled={submitting}
              className="w-full bg-orange-500 text-white py-4 rounded-2xl font-black shadow-xl disabled:opacity-50">
              {submitting
                ? <Loader2 className="animate-spin mx-auto" />
                : editingId ? t("admin.products.save") : t("admin.products.create")}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};