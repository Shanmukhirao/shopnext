import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Star, ShoppingCart, Plus, Minus, ChevronRight, Package, Shield, RotateCcw } from 'lucide-react'
import { productService } from '@/services'
import { useCartStore } from '@/store/cartStore'
import ProductCard from '@/components/ProductCard'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [qty, setQty] = useState(1)
  const [activeImg, setActiveImg] = useState(0)
  const [activeTab, setActiveTab] = useState<'description' | 'reviews'>('description')
  const { addItem, items } = useCartStore()

  const { data, isLoading } = useQuery({
    queryKey: ['product', id],
    queryFn: () => productService.getProduct(id!),
    enabled: !!id,
  })

  const { data: relatedData } = useQuery({
    queryKey: ['products', 'related', (data?.data?.product as any)?.category?._id],
    queryFn: () =>
      productService.getProducts({ category: (data?.data?.product as any).category._id, limit: 5 }),
    enabled: !!(data?.data?.product as any)?.category?._id,
  })

  const product = data?.data?.product as any
  const related = (relatedData?.data?.products || []).filter((p: any) => p._id !== id)
  const inCart = items.some((i) => i.product._id === id)

  const handleAddToCart = () => {
    if (product) {
      addItem(product, qty)
    }
  }

  const handleBuyNow = () => {
    if (product) {
      addItem(product, qty)
      navigate('/cart')
    }
  }

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <Skeleton className="aspect-square rounded-2xl" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="text-center py-24">
        <div className="text-6xl mb-4">😕</div>
        <h2 className="text-2xl font-bold text-gray-700 mb-2">Product not found</h2>
        <Link to="/products" className="text-orange-500 hover:underline">Browse all products</Link>
      </div>
    )
  }

  const images = product.images.length > 0
    ? product.images
    : [`https://placehold.co/600x600?text=${encodeURIComponent(product.name)}`]

  const displayPrice = product.discountPrice ?? product.price
  const discount = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6 flex-wrap">
        <Link to="/" className="hover:text-orange-500">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <Link to="/products" className="hover:text-orange-500">Products</Link>
        {product.category && (
          <>
            <ChevronRight className="w-4 h-4" />
            <Link to={`/category/${product.category.slug}`} className="hover:text-orange-500">
              {product.category.name}
            </Link>
          </>
        )}
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900 truncate max-w-[150px]">{product.name}</span>
      </nav>

      {/* Main product area */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-16">
        {/* Image gallery */}
        <div className="space-y-3">
          <div className="aspect-square rounded-2xl overflow-hidden bg-gray-900 border border-gray-200">
            <img
              src={images[activeImg]}
              alt={product.name}
              className="w-full h-full object-contain p-4"
              onError={(e) => { (e.target as HTMLImageElement).src = `https://placehold.co/600x600?text=${encodeURIComponent(product.name)}`; }}
            />
          </div>
          {images.length > 1 && (
            <div className="flex gap-2">
              {images.map((img: string, i: number) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${activeImg === i ? 'border-orange-500' : 'border-gray-200'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-contain bg-gray-900 p-1"
                    onError={(e) => { (e.target as HTMLImageElement).src = `https://placehold.co/64x64?text=${encodeURIComponent(product.name[0])}`; }} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product info */}
        <div>
          {product.category && (
            <Link to={`/category/${product.category.slug}`}
              className="text-sm text-orange-500 font-medium hover:underline mb-2 block">
              {product.category.name}
            </Link>
          )}
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">{product.name}</h1>

          {/* Rating */}
          {product.numReviews > 0 && (
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`w-4 h-4 ${s <= Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-gray-700">{product.rating.toFixed(1)}</span>
              <span className="text-sm text-gray-400">({product.numReviews} reviews)</span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl font-bold text-gray-900">₹{displayPrice.toLocaleString()}</span>
            {product.discountPrice && (
              <span className="text-lg text-gray-400 line-through">₹{product.price.toLocaleString()}</span>
            )}
            {discount > 0 && (
              <Badge className="bg-green-100 text-green-700">{discount}% OFF</Badge>
            )}
          </div>

          {/* Stock */}
          <div className="mb-6">
            {product.stock > 0 ? (
              <Badge variant="success">
                <Package className="w-3 h-3 mr-1" />
                {product.stock <= 10 ? `Only ${product.stock} left` : 'In Stock'}
              </Badge>
            ) : (
              <Badge variant="destructive">Out of Stock</Badge>
            )}
          </div>

          {/* Quantity */}
          {product.stock > 0 && (
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm font-medium text-gray-700">Quantity:</span>
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 rounded-l-lg"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-semibold text-gray-900">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 rounded-r-lg"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 mb-8">
            <Button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              variant={inCart ? 'secondary' : 'outline'}
              className="flex-1 h-12"
            >
              <ShoppingCart className="w-4 h-4" />
              {inCart ? 'Added to Cart' : 'Add to Cart'}
            </Button>
            <Button
              onClick={handleBuyNow}
              disabled={product.stock === 0}
              className="flex-1 h-12"
            >
              Buy Now
            </Button>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3 p-4 bg-gray-50 rounded-xl">
            {[
              { icon: <Shield className="w-4 h-4 text-green-500" />, label: 'Secure Checkout' },
              { icon: <RotateCcw className="w-4 h-4 text-blue-500" />, label: '7-Day Returns' },
              { icon: <Package className="w-4 h-4 text-orange-500" />, label: 'Fast Delivery' },
            ].map((b) => (
              <div key={b.label} className="flex flex-col items-center gap-1 text-center">
                {b.icon}
                <span className="text-xs text-gray-600">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-12">
        <div className="flex border-b border-gray-200 mb-6">
          {(['description', 'reviews'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 text-sm font-medium capitalize transition-colors border-b-2 -mb-px
                ${activeTab === tab
                  ? 'border-orange-500 text-orange-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            >
              {tab} {tab === 'reviews' && `(${product.numReviews})`}
            </button>
          ))}
        </div>

        {activeTab === 'description' ? (
          <div className="prose max-w-none text-gray-700 leading-relaxed">
            <p>{product.description}</p>
            {product.brand && <p className="mt-4"><strong>Brand:</strong> {product.brand}</p>}
            {product.unit && <p><strong>Unit:</strong> {product.unit}</p>}
          </div>
        ) : (
          <div>
            {product.reviews.length === 0 ? (
              <div className="text-center py-8 text-gray-400">No reviews yet. Be the first to review!</div>
            ) : (
              <div className="space-y-4">
                {product.reviews.map((r: any) => (
                  <div key={r._id} className="bg-white border border-gray-200 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                        <span className="text-orange-600 font-bold text-sm">{r.name[0]}</span>
                      </div>
                      <span className="font-medium text-gray-900">{r.name}</span>
                      <div className="flex ml-auto">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className={`w-3.5 h-3.5 ${s <= r.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{r.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Related Products</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {related.slice(0, 5).map((p: any) => <ProductCard key={p._id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  )
}
