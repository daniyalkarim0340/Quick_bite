// ─────────────────────────────────────────────
// CategoryModal.jsx
// Props: mode ("create"|"edit"), category, onClose, onSave, t
// ─────────────────────────────────────────────
import { useState } from "react";
import { Loader2, Plus, Pencil } from "lucide-react";
import { ModalWrapper } from "../Adminshared";
import Button from "../../Button";
import Input from "../../Input";

export const CategoryModal = ({ mode, category, onClose, onSave, t }) => {
  const [name, setName] = useState(category?.name || "");
  const [description, setDescription] = useState(category?.description || "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const isEdit = mode === "edit";

  const handleSubmit = async () => {
    if (!name.trim()) return setError(t("admin.categories.nameRequired"));
    setError("");
    setSaving(true);
    try {
      await onSave({ name: name.trim(), description: description.trim() });
    } catch (err) {
      setError(
        err.response?.data?.message || t("admin.categories.somethingWrong"),
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <ModalWrapper onClose={onClose} maxWidth="max-w-md">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-orange-100 p-2 rounded-xl">
          {isEdit ? (
            <Pencil size={20} className="text-orange-500" />
          ) : (
            <Plus size={20} className="text-orange-500" />
          )}
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-gray-800">
          {isEdit
            ? t("admin.categories.editCategory")
            : t("admin.categories.addCategory")}
        </h2>
      </div>

      <div className="space-y-4">
        <Input
          label={t("admin.categories.name")}
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Electronics"
          error={error}
        />
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            {t("admin.categories.description")}
            <span className="text-gray-400 font-normal ml-1">
              {t("admin.categories.optional")}
            </span>
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short description..."
            rows={3}
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none
              focus:ring-2 focus:ring-orange-100 focus:border-orange-300 transition-all resize-none"
          />
        </div>
        {error && (
          <p className="text-sm text-red-500 bg-red-50 px-4 py-2 rounded-xl">
            {error}
          </p>
        )}
      </div>

      <div className="mt-6 flex justify-end gap-3">
        <Button
          type="button"
          onClick={onClose}
          className="px-5 py-2 rounded-xl border border-gray-200 text-sm font-medium hover:bg-gray-50 transition-all"
        >
          {t("admin.categories.cancel")}
        </Button>
        <Button
          type="button"
          onClick={handleSubmit}
          disabled={saving}
          className="px-5 py-2 rounded-xl bg-orange-500 text-white text-sm font-semibold
            hover:bg-orange-600 disabled:opacity-60 flex items-center gap-2"
        >
          {saving && <Loader2 size={15} className="animate-spin" />}
          {isEdit
            ? t("admin.categories.saveChanges")
            : t("admin.categories.create")}
        </Button>
      </div>
    </ModalWrapper>
  );
};
