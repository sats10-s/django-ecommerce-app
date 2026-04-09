function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/70 py-12 dark:border-white/8 dark:bg-slate-950/60">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-4 text-sm text-slate-500 lg:grid-cols-4 lg:px-6 dark:text-slate-400">
        <div>
          <h3 className="mb-3 font-[Poppins] text-lg font-semibold text-slate-950 dark:text-white">ShopKart</h3>
          <p>Premium shopping interface built on React, Tailwind, MUI, Framer Motion, and Django REST.</p>
        </div>
        <div>
          <p className="mb-3 font-semibold text-slate-900 dark:text-white">Shopping</p>
          <p>Trending drops</p>
          <p>Best deals</p>
          <p>Wishlist</p>
        </div>
        <div>
          <p className="mb-3 font-semibold text-slate-900 dark:text-white">Support</p>
          <p>Shipping</p>
          <p>Returns</p>
          <p>Payments</p>
        </div>
        <div>
          <p className="mb-3 font-semibold text-slate-900 dark:text-white">Built for conversion</p>
          <p>Fast discovery, rich product pages, cart persistence, and smoother checkout.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
