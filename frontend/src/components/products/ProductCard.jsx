import { IconButton, Rating } from '@mui/material'
import { Heart, ShoppingBag } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { addGuestItem, setRemoteCart } from '../../features/cart/cartSlice'
import { toggleWishlist } from '../../features/wishlist/wishlistSlice'
import { showToast } from '../../features/ui/uiSlice'
import { addToServerCart, fetchCart } from '../../api/shop'

function ProductCard({ product, compact = false }) {
  const MotionArticle = motion.article
  const dispatch = useAppDispatch()
  const token = useAppSelector((state) => state.auth.token)
  const wishlistIds = useAppSelector((state) => state.wishlist.ids)
  const isWishlisted = wishlistIds.includes(product.slug)

  async function handleAddToCart() {
    if (token) {
      try {
        await addToServerCart(product.slug, 1)
        const cart = await fetchCart()
        dispatch(setRemoteCart(cart))
        dispatch(showToast({ severity: 'success', message: `${product.name} added to cart.` }))
      } catch (error) {
        dispatch(showToast({ severity: 'error', message: error.message || 'Could not add to cart.' }))
      }
      return
    }

    dispatch(addGuestItem({ product, quantity: 1 }))
    dispatch(showToast({ severity: 'success', message: `${product.name} saved in local cart.` }))
  }

  return (
    <MotionArticle layout whileHover={{ y: -6 }} className="group overflow-hidden rounded-[30px] border border-slate-200/80 bg-white/80 shadow-[0_18px_50px_rgba(148,163,184,0.18)] backdrop-blur-sm dark:border-white/8 dark:bg-white/6 dark:shadow-black/20">
      <div className="relative overflow-hidden">
        <Link to={`/products/${product.slug}`}>
          <img
            loading="lazy"
            src={product.image}
            alt={product.name}
            className={`w-full object-cover transition duration-500 group-hover:scale-[1.06] ${compact ? 'h-56' : 'h-72'}`}
          />
        </Link>
        <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-800 backdrop-blur dark:bg-slate-950/70 dark:text-white">
          {product.badge}
        </div>
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <IconButton onClick={() => dispatch(toggleWishlist(product.slug))} sx={{ bgcolor: 'rgba(255,255,255,0.82)' }}>
            <Heart size={16} className={isWishlisted ? 'fill-red-500 text-red-500' : 'text-slate-700'} />
          </IconButton>
        </div>
      </div>
      <div className="space-y-3 p-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">{product.category.name}</p>
          <Link to={`/products/${product.slug}`} className="line-clamp-2 font-semibold text-slate-900 dark:text-white">
            {product.name}
          </Link>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Rating value={product.rating} precision={0.1} readOnly size="small" />
          <span className="text-slate-500 dark:text-slate-400">{product.rating} ({product.reviews})</span>
        </div>
        <div className="flex items-end gap-2">
          <span className="text-xl font-bold text-slate-950 dark:text-white">Rs. {Number(product.price).toFixed(2)}</span>
          <span className="text-sm text-slate-400 line-through">Rs. {Number(product.originalPrice).toFixed(2)}</span>
          <span className="text-sm font-semibold text-emerald-600">{product.discount}% off</span>
        </div>
        <button
          onClick={handleAddToCart}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[linear-gradient(135deg,#2874f0,#4fa3ff)] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:brightness-110"
        >
          <ShoppingBag size={16} />
          Quick add
        </button>
      </div>
    </MotionArticle>
  )
}

export default ProductCard
