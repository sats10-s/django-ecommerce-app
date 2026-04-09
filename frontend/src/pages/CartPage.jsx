import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import OrderSummaryCard from '../components/cart/OrderSummaryCard'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { fetchCart, removeServerCartItem, updateServerCartItem } from '../api/shop'
import { removeGuestItem, setRemoteCart, updateGuestQuantity } from '../features/cart/cartSlice'
import { showToast } from '../features/ui/uiSlice'

function CartPage() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const token = useAppSelector((state) => state.auth.token)
  const guestItems = useAppSelector((state) => state.cart.guestItems)
  const remoteCart = useAppSelector((state) => state.cart.remoteCart)
  const cartItems = token ? remoteCart.items : guestItems

  useEffect(() => {
    if (!token) return
    fetchCart().then((data) => dispatch(setRemoteCart(data))).catch(() => {})
  }, [dispatch, token])

  const getUnitPrice = (item) => Number(item.product?.price ?? item.price ?? 0)
  const getQuantity = (item) => Math.max(Number(item.quantity) || 0, 0)
  const getLineTotal = (item) => {
    const totalPrice = Number(item.total_price)
    return Number.isFinite(totalPrice) ? totalPrice : getUnitPrice(item) * getQuantity(item)
  }
  const getOriginalPrice = (item) => {
    const originalPrice = Number(item.originalPrice)
    return Number.isFinite(originalPrice) ? originalPrice : getUnitPrice(item)
  }

  const subtotal = cartItems.reduce((sum, item) => sum + getLineTotal(item), 0)
  const discount = cartItems.reduce(
    (sum, item) => sum + Math.max(getOriginalPrice(item) - getUnitPrice(item), 0) * getQuantity(item),
    0,
  )
  const total = Math.max(subtotal - discount, 0)

  async function handleQuantity(item, quantity) {
    if (token) {
      const data = await updateServerCartItem(item.id, quantity)
      dispatch(setRemoteCart({
        ...remoteCart,
        items: remoteCart.items.map((entry) => (entry.id === item.id ? data : entry)),
        total: remoteCart.items
          .map((entry) => (entry.id === item.id ? Number(data.total_price) : Number(entry.total_price || 0)))
          .reduce((sum, value) => sum + (Number.isFinite(value) ? value : 0), 0),
      }))
      return
    }

    dispatch(updateGuestQuantity({ slug: item.slug, quantity }))
  }

  async function handleRemove(item) {
    if (token) {
      await removeServerCartItem(item.id)
      dispatch(setRemoteCart({
        ...remoteCart,
        items: remoteCart.items.filter((entry) => entry.id !== item.id),
        total: Math.max(Number(remoteCart.total || 0) - getLineTotal(item), 0),
      }))
      return
    }

    dispatch(removeGuestItem(item.slug))
    dispatch(showToast({ severity: 'success', message: `${item.name} removed from cart.` }))
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
      <section className="space-y-4 rounded-[32px] border border-slate-200/80 bg-white/80 p-6 shadow-[0_18px_50px_rgba(148,163,184,0.14)] dark:border-white/8 dark:bg-white/6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">Cart</p>
          <h1 className="mt-2 font-[Poppins] text-3xl font-semibold">Your selected items</h1>
        </div>
        {cartItems.length === 0 ? (
          <p className="rounded-3xl border border-dashed border-slate-200 p-10 text-center text-sm text-slate-500 dark:border-white/10 dark:text-slate-400">Your cart is empty. Add a few products from the catalog.</p>
        ) : null}
        {cartItems.map((item) => (
          <article key={item.id || item.slug} className="grid gap-4 rounded-[28px] border border-slate-100 bg-slate-50/70 p-4 md:grid-cols-[140px_minmax(0,1fr)] dark:border-white/6 dark:bg-slate-900/60">
            <img src={item.product?.image || item.image} alt={item.product?.name || item.name} className="h-32 w-full rounded-[22px] object-cover" />
            <div className="space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-slate-950 dark:text-white">{item.product?.name || item.name}</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Fast shipping eligible</p>
                </div>
                <p className="text-lg font-semibold">Rs. {getLineTotal(item).toFixed(2)}</p>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(event) => handleQuantity(item, Number(event.target.value))}
                  className="w-24 rounded-2xl border border-slate-200 bg-white px-3 py-2 dark:border-white/10 dark:bg-white/6"
                />
                <button onClick={() => handleRemove(item)} className="text-sm font-semibold text-red-500">Remove</button>
              </div>
            </div>
          </article>
        ))}
      </section>
      <OrderSummaryCard subtotal={subtotal} discount={discount} total={total} onAction={() => navigate('/checkout')} disabled={!cartItems.length} />
    </div>
  )
}

export default CartPage
