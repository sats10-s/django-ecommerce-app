const initialState = {
  ids: JSON.parse(localStorage.getItem('shopkart_wishlist') || '[]'),
}

export default function wishlistReducer(state = initialState, action) {
  switch (action.type) {
    case 'wishlist/toggle':
      return state.ids.includes(action.payload)
        ? { ...state, ids: state.ids.filter((id) => id !== action.payload) }
        : { ...state, ids: [...state.ids, action.payload] }
    default:
      return state
  }
}

export const toggleWishlist = (payload) => ({ type: 'wishlist/toggle', payload })
