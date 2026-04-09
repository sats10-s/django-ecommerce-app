import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/products/ProductCard'
import FiltersSidebar from '../components/products/FiltersSidebar'
import ProductSkeleton from '../components/common/ProductSkeleton'
import { useInfiniteProducts } from '../hooks/useInfiniteProducts'
import { fetchCategories } from '../api/catalog'

function ProductListingPage() {
  const [searchParams] = useSearchParams()
  const q = searchParams.get('q') || ''
  const categoryParam = searchParams.get('category') || ''
  const { products, getVisibleProducts, loading, error, hasMore, sentinelRef } = useInfiniteProducts(q, categoryParam)
  const [categories, setCategories] = useState([])
  const [filters, setFilters] = useState({
    priceMax: 10000,
    minRating: 0,
    category: categoryParam,
    sort: 'popularity',
  })

  useEffect(() => {
    fetchCategories().then(setCategories).catch(() => setCategories([]))
  }, [])

  const effectiveFilters = useMemo(
    () => ({ ...filters, category: filters.category || categoryParam }),
    [filters, categoryParam],
  )

  const visibleProducts = useMemo(
    () => getVisibleProducts(effectiveFilters),
    [effectiveFilters, getVisibleProducts],
  )

  return (
    <div className="grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
      <FiltersSidebar categories={categories} filters={effectiveFilters} onChange={setFilters} />
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">Products</p>
            <h1 className="mt-2 font-[Poppins] text-3xl font-semibold">Product grid</h1>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Search, sort, and filter products from your catalog.</p>
          </div>
          <div className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm text-slate-600 dark:border-white/8 dark:bg-white/6 dark:text-slate-300">
            {visibleProducts.length} results
          </div>
        </div>

        {error ? <div className="rounded-3xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">{error}</div> : null}

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visibleProducts.map((product) => <ProductCard key={product.slug} product={product} />)}
          {loading ? Array.from({ length: 3 }).map((_, index) => <ProductSkeleton key={index} />) : null}
        </div>

        <div ref={sentinelRef} className="h-10" />
        {!hasMore && products.length > 0 ? (
          <p className="text-center text-sm text-slate-500 dark:text-slate-400">End of products.</p>
        ) : null}
      </section>
    </div>
  )
}

export default ProductListingPage
