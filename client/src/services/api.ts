import axios from 'axios'

// In dev, Vite proxies /api → localhost:5000 (see vite.config.ts)
// In production, set VITE_API_URL to your deployed API
const BASE_URL = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('shopnest_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('shopnest_token')
      localStorage.removeItem('shopnest_user')
    }
    return Promise.reject(error)
  }
)

export default api
