import api from './api'

export const authService = {
  sendOTP: (phone: string, name?: string) =>
    api.post('/auth/send-otp', { phone, ...(name && { name }) }),
  verifyOTP: (phone: string, otp: string, name?: string) =>
    api.post('/auth/verify-otp', { phone, otp, ...(name && { name }) }),
  getMe: () => api.get('/auth/me'),
}

export const productService = {
  getProducts: (params?: Record<string, string | number>) =>
    api.get('/products', { params }),
  getProduct: (id: string) => api.get(`/products/${id}`),
  createProduct: (data: Record<string, unknown>) => api.post('/products', data),
  updateProduct: (id: string, data: Record<string, unknown>) => api.put(`/products/${id}`, data),
  deleteProduct: (id: string) => api.delete(`/products/${id}`),
  getAdminStats: () => api.get('/products/admin/stats'),
}

export const categoryService = {
  getCategories: () => api.get('/categories'),
  getCategory: (slug: string) => api.get(`/categories/${slug}`),
  createCategory: (data: Record<string, unknown>) => api.post('/categories', data),
}

export const orderService = {
  createOrder: (data: Record<string, unknown>) => api.post('/orders', data),
  getMyOrders: () => api.get('/orders/my-orders'),
  getAllOrders: () => api.get('/orders'),
  updateOrderStatus: (id: string, status: string) =>
    api.put(`/orders/${id}/status`, { status }),
}
