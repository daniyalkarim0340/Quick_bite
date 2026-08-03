const CartSummary = ({ items, totals, formatPrice }) => (
  <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
    <h2 className="text-[16px] font-semibold text-[#1F2937] mb-4">Your Order</h2>

    <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
      {items.map((item) => {
        const itemSubtotal = item.price * item.qty;
        const hasBulk = item.qty >= 3;
        const bulkDiscount = hasBulk ? itemSubtotal * 0.05 : 0;
        const finalTotal = itemSubtotal - bulkDiscount;
        const hasOffer = item.offerDiscount > 0;

        return (
          <div key={item.id} className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-[#E63946] text-white text-[13px] font-bold flex items-center justify-center shrink-0">
              {item.qty}
            </span>
            <div className="grow min-w-0">
              <p className="text-[14px] font-semibold text-[#1F2937] truncate">{item.title}</p>
              {item.optionLabel && <p className="text-[12px] text-gray-400">{item.optionLabel}</p>}
              {hasBulk && <p className="text-[11px] text-green-600">5% bulk discount</p>}
              {hasOffer && <p className="text-[11px] text-orange-500">Offer applied</p>}
            </div>
            <span className="text-[14px] font-semibold text-[#2A9D8F] shrink-0">{formatPrice(finalTotal)}</span>
          </div>
        );
      })}
    </div>

    <div className="border-t border-gray-100 my-4" />

    <div className="space-y-2">
      <div className="flex justify-between text-[14px] text-gray-500">
        <span>Subtotal</span>
        <span>{totals.formatted.subtotal}</span>
      </div>
      <div className="flex justify-between text-[14px] text-gray-500">
        <span>Delivery fee</span>
        <span>{totals.formatted.deliveryFee}</span>
      </div>
      <div className="flex justify-between text-[17px] font-semibold text-[#1F2937] pt-2 border-t border-gray-100">
        <span>Total</span>
        <span className="text-[#2A9D8F]">{totals.formatted.total}</span>
      </div>
    </div>
  </div>
);

export default CartSummary;

