export interface User {
  _id: string
  phone: string
  name?: string
  email?: string
  role: 'user' | 'admin'
  isVerified: boolean
  createdAt: string
}

export interface Category {
  _id: string
  name: string
  slug: string
  image: string
  description?: string
  isActive: boolean
}

export interface Review {
  _id: string
  user: string
  name: string
  rating: number
  comment: string
  createdAt: string
}

export interface Product {
  _id: string
  name: string
  slug: string
  description: string
  price: number
  discountPrice?: number
  images: string[]
  category: Category | string
  stock: number
  rating: number
  numReviews: number
  reviews: Review[]
  isActive: boolean
  isFeatured: boolean
  brand?: string
  unit?: string
  createdAt: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface Address {
  fullName: string
  phone: string
  addressLine1: string
  addressLine2?: string
  city: string
  state: string
  pincode: string
}

export interface OrderItem {
  product: string | Product
  name: string
  image: string
  price: number
  quantity: number
}

export interface Order {
  _id: string
  user: string | User
  items: OrderItem[]
  shippingAddress: Address
  subtotal: number
  deliveryCharge: number
  total: number
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded'
  paymentMethod: string
  createdAt: string
}

export interface PaginationInfo {
  page: number
  limit: number
  total: number
  pages: number
}

export interface ProductsResponse {
  success: boolean
  products: Product[]
  pagination: PaginationInfo
}

export interface ApiResponse<T> {
  success: boolean
  message?: string
  data?: T
}
