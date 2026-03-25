import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { ArrowRight, ChevronRight, Star, Truck, ShieldCheck, RotateCcw } from 'lucide-react'
import { categoryService, productService } from '@/services'
import ProductCard from '@/components/ProductCard'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'

const HERO_SLIDES = [
  {
    title: 'Fresh Groceries\nDelivered Fast',
    sub: 'Shop from 1000+ products across all categories',
    bg: 'from-orange-500 to-amber-400',
    emoji: '🛒',
  },
  {
    title: 'Best Prices\n& Daily Deals',
    sub: "Don't miss our amazing offers — new deals every day",
    bg: 'from-green-500 to-teal-400',
    emoji: '🏷️',
  },
]

export default function HomePage() {
  const { data: catData } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoryService.getCategories(),
  })
  const { data: featData, isLoading: featLoading } = useQuery({
    queryKey: ['products', 'featured'],
    queryFn: () => productService.getProducts({ featured: 'true', limit: 8 }),
  })
  const { data: newData, isLoading: newLoading } = useQuery({
    queryKey: ['products', 'new'],
    queryFn: () => productService.getProducts({ sort: '-createdAt', limit: 8 }),
  })

  const categories = catData?.data?.categories || []
  const featuredProducts = featData?.data?.products || []
  const newProducts = newData?.data?.products || []

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-orange-500 to-amber-400 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 text-center md:text-left">
            <span className="inline-block bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">
              🎉 Free delivery on orders above ₹499
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-4">
              Your One-Stop<br />
              <span className="text-amber-100">ShopNest</span>
            </h1>
            <p className="text-orange-100 text-lg mb-8 max-w-md mx-auto md:mx-0">
              Fresh groceries, household essentials, and more — delivered to your doorstep.
            </p>
            <div className="flex gap-3 justify-center md:justify-start">
              <Link to="/products">
                <Button className="bg-white text-orange-600 hover:bg-orange-50 h-12 px-6 font-semibold">
                  Shop Now <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/products?featured=true">
                <Button variant="outline" className="border-white text-white bg-transparent hover:bg-white/10 h-12 px-6">
                  View Deals
                </Button>
              </Link>
            </div>
          </div>
          <div className="text-[8rem] sm:text-[10rem] leading-none select-none">🛒</div>
        </div>
      </section>

      {/* Features strip */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { icon: <Truck className="w-5 h-5 text-orange-500" />, title: 'Free Delivery', sub: 'Orders above ₹499' },
              { icon: <ShieldCheck className="w-5 h-5 text-green-500" />, title: 'Secure Payment', sub: '100% safe & secure' },
              { icon: <RotateCcw className="w-5 h-5 text-blue-500" />, title: 'Easy Returns', sub: '7-day return policy' },
              { icon: <Star className="w-5 h-5 text-amber-500" />, title: 'Quality Products', sub: 'Handpicked for you' },
            ].map((f) => (
              <div key={f.title} className="flex items-center gap-3 py-3">
                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0">{f.icon}</div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{f.title}</p>
                  <p className="text-xs text-gray-500">{f.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Shop by Category</h2>
              <p className="text-gray-500 text-sm mt-0.5">Browse our wide range of categories</p>
            </div>
            <Link to="/products" className="flex items-center gap-1 text-sm text-orange-500 hover:underline font-medium">
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
            {categories.slice(0, 8).map((cat: any) => (
              <Link
                key={cat._id}
                to={`/category/${cat.slug}`}
                className="group flex flex-col items-center gap-2 p-3 rounded-xl bg-white border border-gray-200 hover:border-orange-300 hover:shadow-md transition-all"
              >
                <div className="w-14 h-14 rounded-full overflow-hidden bg-orange-50">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    onError={(e) => { (e.target as HTMLImageElement).src = `https://placehold.co/56x56?text=${encodeURIComponent(cat.name[0])}`; }}
                  />
                </div>
                <span className="text-xs font-medium text-gray-700 text-center leading-tight">{cat.name}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">🔥 Trending Now</h2>
            <p className="text-gray-500 text-sm mt-0.5">Our most popular picks</p>
          </div>
          <Link to="/products?featured=true" className="flex items-center gap-1 text-sm text-orange-500 hover:underline font-medium">
            View all <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        {featLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {Array(8).fill(0).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-square rounded-xl" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : featuredProducts.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <p>No featured products yet. Add some from the admin dashboard.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {featuredProducts.map((p: any) => <ProductCard key={p._id} product={p} />)}
          </div>
        )}
      </section>

      {/* Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="rounded-2xl bg-gradient-to-r from-gray-900 to-gray-700 text-white p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold mb-2">Shop Faster with ShopNest App</h3>
            <p className="text-gray-300">Available on iOS & Android. Download now.</p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="bg-white text-gray-900 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-colors">
                🍎 App Store
              </a>
              <a href="#" className="bg-white text-gray-900 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-gray-100 transition-colors">
                ▶ Google Play
              </a>
            </div>
          </div>
          <div className="text-7xl select-none">📱</div>
        </div>
      </section>

      {/* Newest Arrivals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">✨ New Arrivals</h2>
            <p className="text-gray-500 text-sm mt-0.5">Fresh additions to our store</p>
          </div>
          <Link to="/products?sort=-createdAt" className="flex items-center gap-1 text-sm text-orange-500 hover:underline font-medium">
            View all <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        {newLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {Array(8).fill(0).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-square rounded-xl" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : newProducts.length === 0 ? (
          <div className="text-center py-12 text-gray-400">No products yet.</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {newProducts.map((p: any) => <ProductCard key={p._id} product={p} />)}
          </div>
        )}
      </section>
    </div>
  )
}
