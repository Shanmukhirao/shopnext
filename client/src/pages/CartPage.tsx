import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag } from 'lucide-react'
import { useMutation } from '@tanstack/react-query'
import { useCartStore } from '@/store/cartStore'
import { useAuthStore } from '@/store/authStore'
import { orderService } from '@/services'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, subtotal } = useCartStore()
  const { isAuthenticated, user } = useAuthStore()
  const navigate = useNavigate()

  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'address' | 'success'>('cart')
  const [address, setAddress] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pincode: '',
  })

  const sub = subtotal()
  const delivery = sub > 0 ? (sub >= 499 ? 0 : 49) : 0
  const total = sub + delivery

  const orderMutation = useMutation({
    mutationFn: () =>
      orderService.createOrder({
        items: items.map((i) => ({
          product: i.product._id,
          name: i.product.name,
          image: i.product.images[0] || '',
          price: i.product.discountPrice ?? i.product.price,
          quantity: i.quantity,
        })),
        shippingAddress: address,
        subtotal: sub,
        deliveryCharge: delivery,
        total,
        paymentMethod: 'COD',
      }),
    onSuccess: () => {
      clearCart()
      setCheckoutStep('success')
    },
  })

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    orderMutation.mutate()
  }

  if (checkoutStep === 'success') {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 bg-gradient-to-br from-green-50 to-white">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-5xl">🎉</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Order Placed!</h1>
          <p className="text-gray-600 mb-8">
            Thank you for your order. We'll confirm it shortly and deliver to your address.
          </p>
          <div className="flex gap-3 justify-center">
            <Link to="/">
              <Button>Continue Shopping</Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-24 h-24 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-10 h-10 text-orange-300" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty!</h2>
          <p className="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
          <Link to="/products">
            <Button className="h-12 px-8">
              <ShoppingBag className="w-4 h-4" /> Shop Now
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  if (checkoutStep === 'address') {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => setCheckoutStep('cart')} className="text-gray-500 hover:text-gray-700">
            ← Back
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Delivery Address</h1>
        </div>

        <form onSubmit={handleAddressSubmit} className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <Input required value={address.fullName} onChange={(e) => setAddress({ ...address, fullName: e.target.value })} placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                <Input required value={address.phone} onChange={(e) => setAddress({ ...address, phone: e.target.value })} placeholder="9876543210" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Address Line 1 *</label>
              <Input required value={address.addressLine1} onChange={(e) => setAddress({ ...address, addressLine1: e.target.value })} placeholder="House No., Street, Area" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Address Line 2</label>
              <Input value={address.addressLine2} onChange={(e) => setAddress({ ...address, addressLine2: e.target.value })} placeholder="Landmark (optional)" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                <Input required value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} placeholder="Hyderabad" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">State *</label>
                <Input required value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} placeholder="Telangana" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Pincode *</label>
                <Input required value={address.pincode} onChange={(e) => setAddress({ ...address, pincode: e.target.value })} placeholder="500049" maxLength={6} />
              </div>
            </div>
          </div>

          {/* Order summary */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Order Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
                <span>₹{sub.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery Charge</span>
                <span className={delivery === 0 ? 'text-green-600 font-medium' : ''}>
                  {delivery === 0 ? 'FREE' : `₹${delivery}`}
                </span>
              </div>
              <div className="pt-2 border-t border-gray-200 flex justify-between font-bold text-gray-900 text-base">
                <span>Total</span>
                <span>₹{total.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <Button type="submit" loading={orderMutation.isPending} className="w-full h-12 text-base">
            Place Order (Cash on Delivery)
          </Button>
        </form>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        Shopping Cart <span className="text-gray-400 font-normal text-lg">({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart items */}
        <div className="lg:col-span-2 space-y-3">
          {items.map(({ product, quantity }) => {
            const price = product.discountPrice ?? product.price
            return (
              <div key={product._id} className="bg-white rounded-xl border border-gray-200 p-4 flex gap-4">
                <Link to={`/products/${product._id}`} className="shrink-0">
                  <img
                    src={product.images[0] || `https://placehold.co/80x80?text=${encodeURIComponent(product.name)}`}
                    alt={product.name}
                    className="w-20 h-20 rounded-lg object-cover bg-gray-50"
                    onError={(e) => { (e.target as HTMLImageElement).src = `https://placehold.co/80x80?text=${encodeURIComponent(product.name)}`; }}
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/products/${product._id}`}>
                    <h3 className="font-medium text-gray-900 text-sm mb-1 hover:text-orange-600 line-clamp-2">{product.name}</h3>
                  </Link>
                  {typeof product.category === 'object' && (
                    <p className="text-xs text-gray-500 mb-2">{product.category.name}</p>
                  )}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-gray-200 rounded-lg">
                      <button
                        onClick={() => updateQuantity(product._id, quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 rounded-l-lg"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold">{quantity}</span>
                      <button
                        onClick={() => updateQuantity(product._id, quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 rounded-r-lg"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="font-bold text-gray-900">₹{(price * quantity).toLocaleString()}</span>
                    <button
                      onClick={() => removeItem(product._id)}
                      className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Order summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-20">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>

            <div className="space-y-3 mb-4">
              {delivery === 0 && sub > 0 && (
                <div className="flex items-center gap-2 bg-green-50 text-green-700 text-xs px-3 py-2 rounded-lg">
                  <Tag className="w-3.5 h-3.5" />
                  Congrats! You get FREE delivery
                </div>
              )}
              {delivery > 0 && (
                <div className="flex items-center gap-2 bg-orange-50 text-orange-700 text-xs px-3 py-2 rounded-lg">
                  <Tag className="w-3.5 h-3.5" />
                  Add ₹{499 - sub} more for free delivery
                </div>
              )}
            </div>

            <div className="space-y-2 text-sm border-t border-gray-100 pt-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>₹{sub.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery</span>
                <span className={delivery === 0 ? 'text-green-600 font-medium' : ''}>
                  {delivery === 0 ? 'FREE' : `₹${delivery}`}
                </span>
              </div>
              <div className="pt-3 mt-2 border-t border-gray-200 flex justify-between font-bold text-gray-900 text-lg">
                <span>Total</span>
                <span>₹{total.toLocaleString()}</span>
              </div>
            </div>

            <Button
              onClick={() => {
                if (!isAuthenticated) navigate('/login')
                else setCheckoutStep('address')
              }}
              className="w-full h-12 mt-6 text-base"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </Button>

            <Link to="/products" className="block text-center mt-3 text-sm text-gray-500 hover:text-orange-500">
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
