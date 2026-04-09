const initialGuestItems = (() => {
  const stored = localStorage.getItem('shopkart_cart')
  return stored ? JSON.parse(stored) : []
})()

const initialState = {
  guestItems: initialGuestItems,
  remoteCart: { items: [], total: 0 },
}

function upsertGuestItem(items, product, quantity = 1) {
  const existing = items.find((item) => item.slug === product.slug)
  if (existing) {
    return items.map((item) =>
      item.slug === product.slug
        ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock || 10) }
        : item,
    )
  }
  return [...items, { ...product, quantity }]
}

export default function cartReducer(state = initialState, action) {
  switch (action.type) {
    case 'cart/addGuestItem':
      return { ...state, guestItems: upsertGuestItem(state.guestItems, action.payload.product, action.payload.quantity) }
    case 'cart/updateGuestQuantity':
      return {
        ...state,
        guestItems: state.guestItems.map((item) =>
          item.slug === action.payload.slug ? { ...item, quantity: Math.max(1, action.payload.quantity) } : item,
        ),
      }
    case 'cart/removeGuestItem':
      return { ...state, guestItems: state.guestItems.filter((item) => item.slug !== action.payload) }
    case 'cart/setRemoteCart':
      return { ...state, remoteCart: action.payload }
    case 'cart/clearGuestCart':
      return { ...state, guestItems: [] }
    default:
      return state
  }
}

export const addGuestItem = (payload) => ({ type: 'cart/addGuestItem', payload })
export const updateGuestQuantity = (payload) => ({ type: 'cart/updateGuestQuantity', payload })
export const removeGuestItem = (payload) => ({ type: 'cart/removeGuestItem', payload })
export const setRemoteCart = (payload) => ({ type: 'cart/setRemoteCart', payload })
export const clearGuestCart = () => ({ type: 'cart/clearGuestCart' })
