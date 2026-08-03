import { useOffers } from "../../../admin/hooks/useOffers.jsx";
import { useTranslation } from "react-i18next";
import { X, Calendar, Clock, Percent } from "lucide-react";
import { MultiSelect } from "./MultiSelect";
import Button from "../../../../Components/UI/Button";
import Input from "../../../../Components/UI/Input";

export const OfferModal = () => {
  const { t } = useTranslation();
  const {
    showModal,
    setShowModal,
    editingId,
    register,
    handleSubmit,
    onSubmit,
    errors,
    watch,
    submitting,
    allProducts,
    dropdowns,
    toggleDropdown,
    toggleProduct,
  } = useOffers();

  if (!showModal) return null;

  const discountType = watch("discountType");
  const isPercentage = discountType === "percentage";

  return (
    <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-[2.5rem] w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="p-8 border-b flex justify-between items-center bg-gray-50 sticky top-0">
          <h2 className="text-xl font-black text-gray-900">
            {editingId
              ? t("admin.offers.editOffer")
              : t("admin.offers.createOffer")}
          </h2>
          <Button onClick={() => setShowModal(false)} ariaLabel={t("admin.shared.close") || "Close"}>
            <X size={20} />
          </Button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-4">
          {/* Root Error */}
          {errors.root && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-2xl">
              <p className="text-red-600 text-sm font-medium">
                {errors.root.message}
              </p>
            </div>
          )}

          {/* Title */}
          <Input
            placeholder={t("admin.offers.offerTitle")}
            error={errors.title?.message}
            {...register("title", {
              required: "Title is required",
              minLength: { value: 2, message: "Min 2 chars" },
            })}
          />

          {/* Description */}
          <textarea
            placeholder={t("admin.offers.description")}
            rows={3}
            className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl px-5 py-3.5 outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 focus:bg-white transition-all text-sm shadow-sm resize-none"
            {...register("description")}
          />

          {/* Discount Type & Value */}
          <div className="grid grid-cols-2 gap-4">
            <select
              className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl px-5 py-3.5 outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 focus:bg-white cursor-pointer transition-all text-sm appearance-none"
              {...register("discountType")}
            >
              <option value="percentage">{t("admin.offers.percentage")}</option>
              <option value="fixed">{t("admin.offers.fixedAmount")}</option>
            </select>
            <Input
              type="number"
              placeholder={t("admin.offers.discountValue")}
              min="0"
              max={isPercentage ? "100" : undefined}
              error={errors.discountValue?.message}
              {...register("discountValue", {
                required: "Required",
                min: { value: 1, message: "Min 1" },
                max: isPercentage
                  ? { value: 100, message: "Max 100%" }
                  : undefined,
                valueAsNumber: true,
              })}
            />
          </div>

          {/* Date Range */}
          <div className="grid grid-cols-2 gap-4">
            <Input
              label={t("admin.offers.startTime")}
              type="datetime-local"
              error={errors.startTime?.message}
              {...register("startTime", { required: "Required" })}
              icon={Calendar}
            />
            <Input
              label={t("admin.offers.endTime")}
              type="datetime-local"
              error={errors.endTime?.message}
              {...register("endTime", { required: "Required" })}
              icon={Clock}
            />
          </div>

          {/* Products MultiSelect */}
          <MultiSelect
            label={t("admin.offers.selectProducts")}
            type="product"
            items={allProducts}
            selected={watch("products") || []}
            open={dropdowns.product}
            onToggle={() => toggleDropdown("product")}
            onSelect={toggleProduct}
            error={errors.products?.message}
          />

          {/* Active Toggle */}
          <div className="p-4 bg-gray-50 rounded-2xl">
            <label className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-3">
                <div
                  className={`w-3 h-3 rounded-full ${watch("isActive") ? "bg-green-500" : "bg-gray-400"}`}
                />
                <span className="text-sm font-bold text-gray-700">
                  {t("admin.offers.statusLabel")}:
                </span>
                <span
                  className={`text-sm font-bold ${watch("isActive") ? "text-green-600" : "text-gray-500"}`}
                >
                  {watch("isActive")
                    ? t("admin.offers.active")
                    : t("admin.offers.notActive")}
                </span>
              </div>
              <div className="relative">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  {...register("isActive")}
                />
                <div className="w-12 h-6 bg-gray-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500" />
              </div>
            </label>
          </div>

          {/* Submit */}
          <Button
            type="submit"
            disabled={submitting}
            loading={submitting}
            className="w-full bg-orange-500 text-white py-4 rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-orange-100 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {editingId
              ? t("admin.offers.updateOffer")
              : t("admin.offers.createOffer")}
          </Button>
        </form>
      </div>
    </div>
  );
};
