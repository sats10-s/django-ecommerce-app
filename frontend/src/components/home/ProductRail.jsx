import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProductCard from '../products/ProductCard'

function ProductRail({ title, subtitle, products = [] }) {
  return (
    <section className="space-y-5">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-600">Featured collection</p>
          <h2 className="mt-2 font-[Poppins] text-2xl font-semibold">{title}</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
        </div>
        <Link to="/products" className="hidden items-center gap-1 text-sm font-semibold text-blue-600 md:inline-flex">
          See all <ChevronRight size={16} />
        </Link>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {products.map((product) => (
          <div key={product.slug} className="min-w-[285px] max-w-[285px] flex-none">
            <ProductCard product={product} compact />
          </div>
        ))}
      </div>
    </section>
  )
}

export default ProductRail
