import { Link } from 'react-router-dom'
import { ShoppingCart, Star } from 'lucide-react'
import { Product } from '@/types'
import { useCartStore } from '@/store/cartStore'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { cn } from '@/lib/utils'

interface ProductCardProps {
  product: Product
  className?: string
}

export default function ProductCard({ product, className }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem)
  const items = useCartStore((s) => s.items)
  const inCart = items.some((i) => i.product._id === product._id)

  const displayPrice = product.discountPrice ?? product.price
  const discount = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0

  return (
    <div className={cn('group bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-all duration-200', className)}>
      <Link to={`/products/${product._id}`} className="block relative">
        <div className="aspect-square bg-gray-900 overflow-hidden">
          <img
            src={product.images[0] || `https://placehold.co/300x300?text=${encodeURIComponent(product.name)}`}
            alt={product.name}
            className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
            onError={(e) => { (e.target as HTMLImageElement).src = `https://placehold.co/300x300?text=${encodeURIComponent(product.name)}`; }}
          />
        </div>
        {discount > 0 && (
          <Badge className="absolute top-2 left-2 bg-red-500 text-white">
            -{discount}%
          </Badge>
        )}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
            <Badge variant="secondary" className="text-sm">Out of Stock</Badge>
          </div>
        )}
      </Link>

      <div className="p-3">
        <Link to={`/products/${product._id}`}>
          <p className="text-xs text-gray-500 mb-0.5 truncate">
            {typeof product.category === 'object' ? product.category.name : ''}
          </p>
          <h3 className="text-sm font-medium text-gray-900 line-clamp-2 mb-2 group-hover:text-orange-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        {product.rating > 0 && (
          <div className="flex items-center gap-1 mb-2">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="text-xs text-gray-600">{product.rating.toFixed(1)}</span>
            <span className="text-xs text-gray-400">({product.numReviews})</span>
          </div>
        )}

        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-base font-bold text-gray-900">₹{displayPrice.toLocaleString()}</span>
            {product.discountPrice && (
              <span className="text-xs text-gray-400 line-through ml-1.5">₹{product.price.toLocaleString()}</span>
            )}
            {product.unit && (
              <span className="text-xs text-gray-500 ml-1">/{product.unit}</span>
            )}
          </div>
        </div>

        <Button
          onClick={() => addItem(product)}
          disabled={product.stock === 0}
          size="sm"
          variant={inCart ? 'secondary' : 'default'}
          className="w-full mt-3"
        >
          <ShoppingCart className="w-3.5 h-3.5" />
          {inCart ? 'Added' : 'Add to Cart'}
        </Button>
      </div>
    </div>
  )
}
