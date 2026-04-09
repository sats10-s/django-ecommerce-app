function OrderSummaryCard({ subtotal, discount, total, ctaLabel = 'Proceed to checkout', onAction, disabled }) {
  const safeSubtotal = Number.isFinite(subtotal) ? subtotal : 0
  const safeDiscount = Number.isFinite(discount) ? discount : 0
  const safeTotal = Number.isFinite(total) ? total : 0

  return (
    <aside className="sticky top-24 space-y-4 rounded-[30px] border border-slate-200/80 bg-white/80 p-6 shadow-[0_18px_50px_rgba(148,163,184,0.14)] dark:border-white/8 dark:bg-white/6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">Order summary</p>
        <h3 className="mt-2 font-[Poppins] text-2xl font-semibold">Price details</h3>
      </div>
      <div className="space-y-3 text-sm">
        <div className="flex justify-between"><span>MRP</span><span>Rs. {safeSubtotal.toFixed(2)}</span></div>
        <div className="flex justify-between text-emerald-600"><span>Discount</span><span>- Rs. {safeDiscount.toFixed(2)}</span></div>
        <div className="flex justify-between"><span>Delivery</span><span>Free</span></div>
      </div>
      <div className="flex justify-between border-t border-dashed border-slate-200 pt-4 text-lg font-semibold dark:border-white/10">
        <span>Total</span>
        <span>Rs. {safeTotal.toFixed(2)}</span>
      </div>
      <button
        disabled={disabled}
        onClick={onAction}
        className="w-full rounded-2xl bg-[linear-gradient(135deg,#2874f0,#4fa3ff)] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {ctaLabel}
      </button>
    </aside>
  )
}

export default OrderSummaryCard
