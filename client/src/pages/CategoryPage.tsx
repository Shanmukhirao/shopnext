import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { ChevronRight } from 'lucide-react'
import { categoryService, productService } from '@/services'
import ProductCard from '@/components/ProductCard'
import { Skeleton } from '@/components/ui/skeleton'

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>()

  const { data: catData, isLoading: catLoading } = useQuery({
    queryKey: ['category', slug],
    queryFn: () => categoryService.getCategory(slug!),
    enabled: !!slug,
  })

  const category = catData?.data?.category

  const { data, isLoading } = useQuery({
    queryKey: ['products', 'category', category?._id],
    queryFn: () => productService.getProducts({ category: category._id, limit: 20 }),
    enabled: !!category?._id,
  })

  const products = data?.data?.products || []

  if (catLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <Skeleton className="h-48 rounded-2xl w-full" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {Array(8).fill(0).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-square rounded-xl" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (!category) {
    return (
      <div className="text-center py-24">
        <div className="text-6xl mb-4">😕</div>
        <h2 className="text-2xl font-bold text-gray-700 mb-2">Category not found</h2>
        <Link to="/products" className="text-orange-500 hover:underline">Browse all products</Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-orange-500">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <Link to="/products" className="hover:text-orange-500">Products</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900 font-medium">{category.name}</span>
      </nav>

      {/* Banner */}
      <div className="relative rounded-2xl overflow-hidden mb-8 h-48 sm:h-56 bg-gradient-to-r from-orange-500 to-amber-400">
        <img
          src={category.image}
          alt={category.name}
          className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-80"
          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
        />
        <div className="absolute inset-0 flex flex-col justify-center px-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">{category.name}</h1>
          {category.description && (
            <p className="text-orange-100 text-sm max-w-lg">{category.description}</p>
          )}
          <p className="text-white/80 text-sm mt-2">{products.length} products</p>
        </div>
      </div>

      {/* Products */}
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {Array(8).fill(0).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-square rounded-xl" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📦</div>
          <h3 className="text-lg font-semibold text-gray-600 mb-2">No products in this category yet</h3>
          <Link to="/products" className="text-orange-500 hover:underline">Browse all products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {products.map((p: any) => <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </div>
  )
}
