import { useEffect, useMemo, useState } from 'react'
import { Badge, Drawer, IconButton } from '@mui/material'
import { Heart, Menu, Search, ShoppingCart, UserRound } from 'lucide-react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import ThemeToggle from '../common/ThemeToggle'
import { fetchCategories } from '../../api/catalog'
import { getCategoryIcon } from '../../lib/catalog'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { setMobileMenuOpen, showToast } from '../../features/ui/uiSlice'

function Navbar() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { token, user } = useAppSelector((state) => state.auth)
  const wishlistCount = useAppSelector((state) => state.wishlist.ids.length)
  const guestCartCount = useAppSelector((state) => state.cart.guestItems.length)
  const remoteCartCount = useAppSelector((state) => state.cart.remoteCart.items.length)
  const mobileMenuOpen = useAppSelector((state) => state.ui.mobileMenuOpen)
  const cartCount = token ? remoteCartCount : guestCartCount
  const [categories, setCategories] = useState([])
  const [searchValue, setSearchValue] = useState('')

  useEffect(() => {
    fetchCategories().then(setCategories).catch(() => {
      dispatch(showToast({ severity: 'warning', message: 'Categories are temporarily unavailable.' }))
    })
  }, [dispatch])

  const groupedCategories = useMemo(() => categories.slice(0, 8), [categories])

  const navContent = (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <Link to="/" className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#2874f0,#50c6ff)] font-semibold text-white shadow-lg shadow-blue-500/30">S</div>
        <div>
          <p className="font-[Poppins] text-xl font-semibold tracking-tight text-slate-950 dark:text-white">ShopKart</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Premium marketplace</p>
        </div>
      </Link>

      <div className="relative flex-1 lg:max-w-xl">
        <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') navigate(`/products?q=${encodeURIComponent(searchValue)}`)
          }}
          placeholder="Search for products, brands and deals"
          className="w-full rounded-full border border-slate-200 bg-white/90 py-3 pl-11 pr-4 text-sm outline-none ring-0 transition focus:border-blue-400 dark:border-white/10 dark:bg-white/6 dark:text-white"
        />
      </div>

      <div className="hidden items-center gap-4 lg:flex">
        <div className="group relative">
          <button className="rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-400 hover:text-blue-600 dark:border-white/10 dark:bg-white/6 dark:text-slate-200">
            Categories
          </button>
          <div className="invisible absolute left-0 top-14 z-20 w-[560px] rounded-[28px] border border-slate-200/80 bg-white/95 p-5 opacity-0 shadow-2xl shadow-slate-200/50 transition duration-200 group-hover:visible group-hover:opacity-100 dark:border-white/10 dark:bg-slate-950/95 dark:shadow-black/40">
            <div className="grid grid-cols-2 gap-3">
              {groupedCategories.map((category) => {
                const Icon = getCategoryIcon(category.slug)
                return (
                  <NavLink
                    key={category.id}
                    to={`/products?category=${category.slug}`}
                    className="flex items-center gap-3 rounded-2xl border border-slate-100 px-4 py-3 transition hover:border-blue-300 hover:bg-blue-50 dark:border-white/6 dark:hover:bg-white/6"
                  >
                    <Icon size={18} className="text-blue-500" />
                    <span className="text-sm font-medium">{category.name}</span>
                  </NavLink>
                )
              })}
            </div>
          </div>
        </div>
        <NavLink to="/dashboard" className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          <UserRound size={18} />
          {user?.username || 'Login'}
        </NavLink>
        <NavLink to="/dashboard" className="relative text-slate-700 dark:text-slate-200">
          <Badge badgeContent={wishlistCount} color="error">
            <Heart size={20} />
          </Badge>
        </NavLink>
        <NavLink to="/cart" className="relative text-slate-700 dark:text-slate-200">
          <Badge badgeContent={cartCount} color="primary">
            <ShoppingCart size={20} />
          </Badge>
        </NavLink>
        <ThemeToggle />
      </div>
    </div>
  )

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/72 backdrop-blur-xl dark:border-white/8 dark:bg-slate-950/70">
      <div className="mx-auto flex max-w-[1440px] items-center gap-3 px-4 py-4 lg:px-6">
        <div className="flex-1">{navContent}</div>
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <IconButton onClick={() => dispatch(setMobileMenuOpen(true))}>
            <Menu size={18} />
          </IconButton>
        </div>
      </div>
      <Drawer anchor="right" open={mobileMenuOpen} onClose={() => dispatch(setMobileMenuOpen(false))}>
        <div className="flex min-w-[300px] flex-col gap-4 p-5">
          <Link to="/products" onClick={() => dispatch(setMobileMenuOpen(false))}>Shop</Link>
          <Link to="/dashboard" onClick={() => dispatch(setMobileMenuOpen(false))}>Account</Link>
          <Link to="/cart" onClick={() => dispatch(setMobileMenuOpen(false))}>Cart ({cartCount})</Link>
          {groupedCategories.map((category) => (
            <Link
              key={category.id}
              to={`/products?category=${category.slug}`}
              onClick={() => dispatch(setMobileMenuOpen(false))}
            >
              {category.name}
            </Link>
          ))}
        </div>
      </Drawer>
    </header>
  )
}

export default Navbar
