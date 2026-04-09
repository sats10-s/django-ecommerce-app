const initialState = {
  theme: localStorage.getItem('shopkart_theme') || 'light',
  toast: { open: false, message: '', severity: 'success' },
  mobileMenuOpen: false,
}

export default function uiReducer(state = initialState, action) {
  switch (action.type) {
    case 'ui/setTheme':
      return { ...state, theme: action.payload }
    case 'ui/showToast':
      return { ...state, toast: { open: true, ...action.payload } }
    case 'ui/hideToast':
      return { ...state, toast: { ...state.toast, open: false } }
    case 'ui/setMobileMenuOpen':
      return { ...state, mobileMenuOpen: action.payload }
    default:
      return state
  }
}

export const setTheme = (payload) => ({ type: 'ui/setTheme', payload })
export const showToast = (payload) => ({ type: 'ui/showToast', payload })
export const hideToast = () => ({ type: 'ui/hideToast' })
export const setMobileMenuOpen = (payload) => ({ type: 'ui/setMobileMenuOpen', payload })
