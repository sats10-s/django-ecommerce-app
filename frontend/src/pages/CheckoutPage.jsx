import { FormControlLabel, Radio, RadioGroup } from '@mui/material'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import OrderSummaryCard from '../components/cart/OrderSummaryCard'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { fetchProfile, checkoutOrder, fetchCart } from '../api/shop'
import { clearGuestCart, setRemoteCart } from '../features/cart/cartSlice'
import { showToast } from '../features/ui/uiSlice'

function CheckoutPage() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const token = useAppSelector((state) => state.auth.token)
  const guestItems = useAppSelector((state) => state.cart.guestItems)
  const remoteCart = useAppSelector((state) => state.cart.remoteCart)
  const cartItems = token ? remoteCart.items : guestItems
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [form, setForm] = useState({ shipping_name: '', shipping_email: '', shipping_phone: '', shipping_address: '' })

  useEffect(() => {
    if (!token) return
    fetchProfile().then((profile) => {
      setForm({
        shipping_name: profile.username || '',
        shipping_email: profile.email || '',
        shipping_phone: profile.phone || '',
        shipping_address: profile.address || '',
      })
    })
    fetchCart().then((data) => dispatch(setRemoteCart(data)))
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

  async function handlePlaceOrder() {
    if (!token) {
      dispatch(showToast({ severity: 'info', message: 'Login is required for checkout with the Django backend.' }))
      navigate('/dashboard')
      return
    }

    try {
      await checkoutOrder(form)
      dispatch(setRemoteCart({ items: [], total: 0 }))
      dispatch(clearGuestCart())
      dispatch(showToast({ severity: 'success', message: `Order placed using ${paymentMethod.toUpperCase()}.` }))
      navigate('/dashboard')
    } catch (error) {
      dispatch(showToast({ severity: 'error', message: error.message || 'Could not complete checkout.' }))
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
      <section className="space-y-6 rounded-[32px] border border-slate-200/80 bg-white/80 p-6 shadow-[0_18px_50px_rgba(148,163,184,0.14)] dark:border-white/8 dark:bg-white/6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">Checkout</p>
          <h1 className="mt-2 font-[Poppins] text-3xl font-semibold">Secure order placement</h1>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <input placeholder="Full name" value={form.shipping_name} onChange={(event) => setForm({ ...form, shipping_name: event.target.value })} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/6" />
          <input placeholder="Email" value={form.shipping_email} onChange={(event) => setForm({ ...form, shipping_email: event.target.value })} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/6" />
          <input placeholder="Phone" value={form.shipping_phone} onChange={(event) => setForm({ ...form, shipping_phone: event.target.value })} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/6" />
          <input placeholder="City / Landmark" className="rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/6" />
        </div>
        <textarea placeholder="Shipping address" value={form.shipping_address} onChange={(event) => setForm({ ...form, shipping_address: event.target.value })} className="min-h-32 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/6" />

        <div className="rounded-[28px] border border-slate-100 bg-slate-50/80 p-5 dark:border-white/6 dark:bg-slate-900/60">
          <p className="mb-3 font-semibold">Payment methods</p>
          <RadioGroup value={paymentMethod} onChange={(event) => setPaymentMethod(event.target.value)}>
            <FormControlLabel value="cod" control={<Radio />} label="Cash on Delivery" />
            <FormControlLabel value="card" control={<Radio />} label="Credit / Debit Card" />
            <FormControlLabel value="upi" control={<Radio />} label="UPI" />
          </RadioGroup>
        </div>
      </section>
      <OrderSummaryCard subtotal={subtotal} discount={discount} total={total} ctaLabel="Place order" onAction={handlePlaceOrder} disabled={!cartItems.length} />
    </div>
  )
}

export default CheckoutPage
