import { useEffect, useMemo, useState } from 'react'
import { fetchOrders, fetchProfile, loginUser, logoutUser, registerUser, updateProfile } from '../api/shop'
import DashboardTabs from '../components/dashboard/DashboardTabs'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { clearAuth, setCredentials, updateUser } from '../features/auth/authSlice'
import { showToast } from '../features/ui/uiSlice'
import { fetchProducts } from '../api/catalog'
import { enrichProduct } from '../lib/catalog'
import ProductCard from '../components/products/ProductCard'

const initialAuth = { username: '', email: '', password: '', confirmPassword: '' }

function DashboardPage() {
  const dispatch = useAppDispatch()
  const auth = useAppSelector((state) => state.auth)
  const wishlistIds = useAppSelector((state) => state.wishlist.ids)
  const [tab, setTab] = useState('orders')
  const [orders, setOrders] = useState([])
  const [profile, setProfile] = useState({ email: '', address: '', phone: '' })
  const [authMode, setAuthMode] = useState('login')
  const [authForm, setAuthForm] = useState(initialAuth)
  const [wishlistProducts, setWishlistProducts] = useState([])

  useEffect(() => {
    if (!auth.token) return
    fetchProfile().then((data) => setProfile({ email: data.email || '', address: data.address || '', phone: data.phone || '' }))
    fetchOrders().then(setOrders)
  }, [auth.token])

  useEffect(() => {
    fetchProducts({ page: 1 }).then((data) => {
      const products = data.results.map(enrichProduct).filter((product) => wishlistIds.includes(product.slug))
      setWishlistProducts(products)
    })
  }, [wishlistIds])

  const orderCount = useMemo(() => orders.length, [orders])

  async function handleAuthSubmit(event) {
    event.preventDefault()
    try {
      const data = authMode === 'login'
        ? await loginUser({ username: authForm.username, password: authForm.password })
        : await registerUser({ username: authForm.username, email: authForm.email, password1: authForm.password, password2: authForm.confirmPassword })
      dispatch(setCredentials(data))
      dispatch(showToast({ severity: 'success', message: authMode === 'login' ? 'Signed in successfully.' : 'Account created.' }))
    } catch (error) {
      dispatch(showToast({ severity: 'error', message: error.message || 'Authentication failed.' }))
    }
  }

  async function handleProfileSave() {
    try {
      const updated = await updateProfile(profile)
      dispatch(updateUser({ username: updated.username, email: updated.email }))
      dispatch(showToast({ severity: 'success', message: 'Profile updated.' }))
    } catch (error) {
      dispatch(showToast({ severity: 'error', message: error.message || 'Could not update profile.' }))
    }
  }

  async function handleLogout() {
    try {
      await logoutUser()
    } catch {
      // ignore backend logout failure and clear locally
    }
    dispatch(clearAuth())
    dispatch(showToast({ severity: 'success', message: 'Logged out.' }))
  }

  if (!auth.token) {
    return (
      <section className="mx-auto max-w-xl rounded-[36px] border border-slate-200/80 bg-white/80 p-8 shadow-[0_18px_50px_rgba(148,163,184,0.16)] dark:border-white/8 dark:bg-white/6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">Account</p>
        <h1 className="mt-2 font-[Poppins] text-3xl font-semibold">Login or create account</h1>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Access orders, profile management, and the Django-backed cart and checkout flow.</p>
        <form className="mt-6 grid gap-4" onSubmit={handleAuthSubmit}>
          <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/6" placeholder="Username" value={authForm.username} onChange={(event) => setAuthForm({ ...authForm, username: event.target.value })} />
          {authMode === 'register' ? <input className="rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/6" placeholder="Email" value={authForm.email} onChange={(event) => setAuthForm({ ...authForm, email: event.target.value })} /> : null}
          <input type="password" className="rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/6" placeholder="Password" value={authForm.password} onChange={(event) => setAuthForm({ ...authForm, password: event.target.value })} />
          {authMode === 'register' ? <input type="password" className="rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/6" placeholder="Confirm password" value={authForm.confirmPassword} onChange={(event) => setAuthForm({ ...authForm, confirmPassword: event.target.value })} /> : null}
          <button className="rounded-2xl bg-[linear-gradient(135deg,#2874f0,#4fa3ff)] px-4 py-3 font-semibold text-white">{authMode === 'login' ? 'Login' : 'Create account'}</button>
          <button type="button" className="text-sm font-semibold text-blue-600" onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}>
            {authMode === 'login' ? 'Need an account?' : 'Already have an account?'}
          </button>
        </form>
      </section>
    )
  }

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-[28px] border border-slate-200/80 bg-white/80 p-5 shadow-[0_18px_50px_rgba(148,163,184,0.14)] dark:border-white/8 dark:bg-white/6">
          <p className="text-sm text-slate-500 dark:text-slate-400">Signed in as</p>
          <h2 className="mt-2 font-[Poppins] text-2xl font-semibold">{auth.user?.username}</h2>
        </div>
        <div className="rounded-[28px] border border-slate-200/80 bg-white/80 p-5 shadow-[0_18px_50px_rgba(148,163,184,0.14)] dark:border-white/8 dark:bg-white/6">
          <p className="text-sm text-slate-500 dark:text-slate-400">Orders placed</p>
          <h2 className="mt-2 font-[Poppins] text-2xl font-semibold">{orderCount}</h2>
        </div>
        <div className="rounded-[28px] border border-slate-200/80 bg-white/80 p-5 shadow-[0_18px_50px_rgba(148,163,184,0.14)] dark:border-white/8 dark:bg-white/6">
          <p className="text-sm text-slate-500 dark:text-slate-400">Wishlist items</p>
          <h2 className="mt-2 font-[Poppins] text-2xl font-semibold">{wishlistProducts.length}</h2>
        </div>
      </section>

      <DashboardTabs value={tab} onChange={setTab} />

      {tab === 'orders' ? (
        <section className="space-y-4 rounded-[32px] border border-slate-200/80 bg-white/80 p-6 shadow-[0_18px_50px_rgba(148,163,184,0.14)] dark:border-white/8 dark:bg-white/6">
          {orders.length === 0 ? <p className="text-sm text-slate-500 dark:text-slate-400">No orders yet.</p> : null}
          {orders.map((order) => (
            <article key={order.id} className="rounded-[26px] border border-slate-100 bg-slate-50/80 p-5 dark:border-white/6 dark:bg-slate-900/60">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-blue-600">{order.order_id}</p>
                  <h3 className="mt-2 text-lg font-semibold">{order.status}</h3>
                </div>
                <p className="font-semibold">Rs. {Number(order.total_price).toFixed(2)}</p>
              </div>
            </article>
          ))}
        </section>
      ) : null}

      {tab === 'profile' ? (
        <section className="space-y-4 rounded-[32px] border border-slate-200/80 bg-white/80 p-6 shadow-[0_18px_50px_rgba(148,163,184,0.14)] dark:border-white/8 dark:bg-white/6">
          <input value={auth.user?.username || ''} disabled className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/6" />
          <input value={profile.email} onChange={(event) => setProfile({ ...profile, email: event.target.value })} placeholder="Email" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/6" />
          <input value={profile.phone} onChange={(event) => setProfile({ ...profile, phone: event.target.value })} placeholder="Phone" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/6" />
          <textarea value={profile.address} onChange={(event) => setProfile({ ...profile, address: event.target.value })} placeholder="Address" className="min-h-32 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/6" />
          <div className="flex gap-3">
            <button onClick={handleProfileSave} className="rounded-2xl bg-[linear-gradient(135deg,#2874f0,#4fa3ff)] px-5 py-3 font-semibold text-white">Save changes</button>
            <button onClick={handleLogout} className="rounded-2xl border border-slate-200 px-5 py-3 font-semibold dark:border-white/10">Logout</button>
          </div>
        </section>
      ) : null}

      {tab === 'wishlist' ? (
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {wishlistProducts.length === 0 ? <p className="text-sm text-slate-500 dark:text-slate-400">Your wishlist is empty.</p> : null}
          {wishlistProducts.map((product) => <ProductCard key={product.slug} product={product} />)}
        </section>
      ) : null}
    </div>
  )
}

export default DashboardPage
