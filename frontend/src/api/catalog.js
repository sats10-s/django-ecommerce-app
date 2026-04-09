import client from './client'

export const fetchDashboard = async () => {
  const { data } = await client.get('/api/dashboard/')
  return data
}

export const fetchCategories = async () => {
  const { data } = await client.get('/api/categories/')
  return data
}

export const fetchProducts = async (params) => {
  const { data } = await client.get('/api/products/', { params })
  return data
}

export const fetchProduct = async (slug) => {
  const { data } = await client.get(`/api/products/${slug}/`)
  return data
}
