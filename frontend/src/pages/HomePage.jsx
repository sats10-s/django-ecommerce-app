import { useEffect, useMemo, useState } from 'react'
import HeroCarousel from '../components/home/HeroCarousel'
import CategoryGrid from '../components/home/CategoryGrid'
import ProductRail from '../components/home/ProductRail'
import { fetchCategories, fetchDashboard, fetchProducts } from '../api/catalog'
import { enrichProduct } from '../lib/catalog'
import ProductSkeleton from '../components/common/ProductSkeleton'

function HomePage() {
  const [categories, setCategories] = useState([])
  const [dashboard, setDashboard] = useState({ featured: [], top_products: [] })
  const [catalog, setCatalog] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let ignore = false

    async function load() {
      setLoading(true)
      const [categoriesData, dashboardData, productsData] = await Promise.all([
        fetchCategories(),
        fetchDashboard(),
        fetchProducts({ page: 1 }),
      ])
      if (ignore) return
      setCategories(categoriesData)
      setDashboard({
        featured: dashboardData.featured.map(enrichProduct),
        top_products: dashboardData.top_products.map(enrichProduct),
      })
      setCatalog(productsData.results.map(enrichProduct))
      setLoading(false)
    }

    load().catch(() => setLoading(false))
    return () => {
      ignore = true
    }
  }, [])

  const recommended = useMemo(() => [...catalog].reverse(), [catalog])

  return (
    <div className="space-y-8 pb-8">
      <HeroCarousel />
      {loading ? (
        <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => <ProductSkeleton key={index} />)}
        </div>
      ) : null}
      <CategoryGrid categories={categories} />
      <ProductRail title="Trending now" subtitle="Curated drops with the highest engagement." products={dashboard.featured} />
      <ProductRail title="Best deals" subtitle="Offer-first selections with premium positioning." products={catalog} />
      <ProductRail title="Recommended for you" subtitle="A softer merchandising rail inspired by shopper behavior." products={recommended} />
    </div>
  )
}

export default HomePage
