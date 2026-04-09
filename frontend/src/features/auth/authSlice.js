const initialState = (() => {
  const stored = localStorage.getItem('shopkart_auth')
  return stored ? JSON.parse(stored) : { token: '', user: null }
})()

export default function authReducer(state = initialState, action) {
  switch (action.type) {
    case 'auth/setCredentials':
      return { token: action.payload.token, user: action.payload.user }
    case 'auth/updateUser':
      return { ...state, user: action.payload }
    case 'auth/logout':
      return { token: '', user: null }
    default:
      return state
  }
}

export const setCredentials = (payload) => ({ type: 'auth/setCredentials', payload })
export const updateUser = (payload) => ({ type: 'auth/updateUser', payload })
export const clearAuth = () => ({ type: 'auth/logout' })
