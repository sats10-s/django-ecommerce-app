import axios from 'axios'

const client = axios.create({
  baseURL: '/',
  timeout: 10000,
})

client.interceptors.request.use((config) => {
  const auth = JSON.parse(localStorage.getItem('shopkart_auth') || '{}')
  if (auth?.token) {
    config.headers.Authorization = `Token ${auth.token}`
  }
  return config
})

export default client
