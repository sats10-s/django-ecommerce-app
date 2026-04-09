import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/authSlice'
import cartReducer from '../features/cart/cartSlice'
import wishlistReducer from '../features/wishlist/wishlistSlice'
import uiReducer from '../features/ui/uiSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
    ui: uiReducer,
  },
})

store.subscribe(() => {
  const state = store.getState()
  localStorage.setItem('shopkart_auth', JSON.stringify(state.auth))
  localStorage.setItem('shopkart_cart', JSON.stringify(state.cart.guestItems))
  localStorage.setItem('shopkart_wishlist', JSON.stringify(state.wishlist.ids))
  localStorage.setItem('shopkart_theme', state.ui.theme)
})
