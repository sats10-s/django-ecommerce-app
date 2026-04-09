import client from './client'

export const loginUser = async (payload) => {
  const { data } = await client.post('/api/auth/login/', payload)
  return data
}

export const registerUser = async (payload) => {
  const { data } = await client.post('/api/auth/register/', payload)
  return data
}

export const logoutUser = async () => client.post('/api/auth/logout/')

export const fetchProfile = async () => {
  const { data } = await client.get('/api/profile/')
  return data
}

export const updateProfile = async (payload) => {
  const { data } = await client.put('/api/profile/', payload)
  return data
}

export const fetchCart = async () => {
  const { data } = await client.get('/api/cart/')
  return data
}

export const addToServerCart = async (slug, quantity) => {
  const { data } = await client.post(`/api/products/${slug}/add-to-cart/`, { quantity })
  return data
}

export const updateServerCartItem = async (itemId, quantity) => {
  const { data } = await client.patch(`/api/cart/items/${itemId}/`, { quantity })
  return data
}

export const removeServerCartItem = async (itemId) => client.delete(`/api/cart/items/${itemId}/`)

export const checkoutOrder = async (payload) => {
  const { data } = await client.post('/api/checkout/', payload)
  return data
}

export const fetchOrders = async () => {
  const { data } = await client.get('/api/orders/')
  return data
}
