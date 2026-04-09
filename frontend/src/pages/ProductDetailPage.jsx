import { Rating } from '@mui/material'
import { MapPin, ShieldCheck, Truck } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ProductGallery from '../components/products/ProductGallery'
import ReviewList from '../components/products/ReviewList'
import ProductRail from '../components/home/ProductRail'
import { fetchProduct, fetchProducts } from '../api/catalog'
import { enrichProduct } from '../lib/catalog'
import { addGuestItem } from '../features/cart/cartSlice'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { addToServerCart } from '../api/shop'
import { showToast } from '../features/ui/uiSlice'

function ProductDetailPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const token = useAppSelector((state) => state.auth.token)
  const [product, setProduct] = useState(null)
  const [similarProducts, setSimilarProducts] = useState([])
  const [pincode, setPincode] = useState('')
  const [deliveryMessage, setDeliveryMessage] = useState('Enter your pincode to check delivery by Monday.')

  useEffect(() => {
    let ignore = false

    async function load() {
      const detail = enrichProduct(await fetchProduct(slug))
      const similar = await fetchProducts({ category: detail.category.slug, page: 1 })
      if (ignore) return
      setProduct(detail)
      setSimilarProducts(similar.results.map(enrichProduct).filter((item) => item.slug !== detail.slug))
    }

    load()
    return () => {
      ignore = true
    }
  }, [slug])

  const offers = useMemo(() => [
    'Extra 10% off with premium wallet partners',
    'No-cost EMI available on selected cards',
    'Free installation and easy replacement support',
  ], [])

  if (!product) {
    return <div className="rounded-[32px] border border-slate-200 bg-white/80 p-10 text-sm dark:border-white/8 dark:bg-white/6">Loading product details...</div>
  }

  async function handleAddToCart() {
    if (token) {
      try {
        await addToServerCart(product.slug, 1)
        dispatch(showToast({ severity: 'success', message: `${product.name} added to cart.` }))
      } catch (error) {
        dispatch(showToast({ severity: 'error', message: error.message || 'Could not add to cart.' }))
      }
      return
    }

    dispatch(addGuestItem({ product, quantity: 1 }))
    dispatch(showToast({ severity: 'success', message: `${product.name} added to local cart.` }))
  }

  return (
    <div className="space-y-8 pb-8">
      <section className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(360px,0.9fr)]">
        <ProductGallery product={product} />
        <div className="space-y-5 rounded-[32px] border border-slate-200/80 bg-white/80 p-6 shadow-[0_20px_60px_rgba(148,163,184,0.16)] dark:border-white/8 dark:bg-white/6">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">{product.category.name}</p>
            <h1 className="font-[Poppins] text-3xl font-semibold leading-tight md:text-4xl">{product.name}</h1>
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <div className="rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">{product.badge}</div>
              <div className="flex items-center gap-2">
                <Rating value={product.rating} precision={0.1} readOnly />
                <span className="text-slate-500 dark:text-slate-400">{product.rating} ({product.reviews} reviews)</span>
              </div>
            </div>
          </div>

          <div className="space-y-2 border-y border-dashed border-slate-200 py-5 dark:border-white/10">
            <div className="flex items-end gap-3">
              <span className="text-4xl font-bold text-slate-950 dark:text-white">Rs. {Number(product.price).toFixed(2)}</span>
              <span className="text-lg text-slate-400 line-through">Rs. {Number(product.originalPrice).toFixed(2)}</span>
              <span className="font-semibold text-emerald-600">{product.discount}% off</span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Inclusive of all taxes. Premium packaging and delivery included.</p>
          </div>

          <div className="space-y-3">
            <p className="font-semibold">Top offers</p>
            {offers.map((offer) => (
              <div key={offer} className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 px-4 py-3 text-sm dark:border-white/6 dark:bg-slate-900/60">
                <ShieldCheck size={16} className="text-blue-600" />
                <span>{offer}</span>
              </div>
            ))}
          </div>

          <div className="space-y-3 rounded-[24px] border border-slate-100 bg-slate-50/80 p-4 dark:border-white/6 dark:bg-slate-900/60">
            <div className="flex items-center gap-2 font-semibold"><Truck size={16} /> Delivery check</div>
            <div className="flex gap-3">
              <input
                value={pincode}
                onChange={(event) => setPincode(event.target.value)}
                placeholder="Enter pincode"
                className="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-white/10 dark:bg-white/6"
              />
              <button
                onClick={() => setDeliveryMessage(pincode.length === 6 ? 'Delivery available in 2 days with premium shipping.' : 'Please enter a valid 6 digit pincode.')}
                className="rounded-2xl border border-blue-200 px-4 py-3 text-sm font-semibold text-blue-600 dark:border-blue-500/30"
              >
                Check
              </button>
            </div>
            <p className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400"><MapPin size={14} /> {deliveryMessage}</p>
          </div>

          <div className="sticky bottom-4 z-10 flex gap-3 rounded-[26px] border border-slate-200 bg-white/90 p-3 backdrop-blur dark:border-white/10 dark:bg-slate-950/90">
            <button onClick={handleAddToCart} className="flex-1 rounded-2xl bg-slate-950 px-4 py-4 text-sm font-semibold text-white dark:bg-white dark:text-slate-950">Add to cart</button>
            <button onClick={() => navigate('/checkout')} className="flex-1 rounded-2xl bg-[linear-gradient(135deg,#2874f0,#4fa3ff)] px-4 py-4 text-sm font-semibold text-white">Buy now</button>
          </div>
        </div>
      </section>

      <ReviewList product={product} />
      <ProductRail title="Similar products" subtitle="More products from the same aisle." products={similarProducts} />
    </div>
  )
}

export default ProductDetailPage
