import { useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import { productService, categoryService } from '@/services'
import ProductCard from '@/components/ProductCard'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'

const SORT_OPTIONS = [
  { label: 'Newest First', value: '-createdAt' },
  { label: 'Price: Low to High', value: 'price' },
  { label: 'Price: High to Low', value: '-price' },
  { label: 'Top Rated', value: '-rating' },
]

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [filterOpen, setFilterOpen] = useState(false)

  const page = Number(searchParams.get('page') || 1)
  const sort = searchParams.get('sort') || '-createdAt'
  const category = searchParams.get('category') || ''
  const search = searchParams.get('search') || ''
  const minPrice = searchParams.get('minPrice') || ''
  const maxPrice = searchParams.get('maxPrice') || ''
  const [priceMin, setPriceMin] = useState(minPrice)
  const [priceMax, setPriceMax] = useState(maxPrice)

  const { data, isLoading } = useQuery({
    queryKey: ['products', { page, sort, category, search, minPrice, maxPrice }],
    queryFn: () =>
      productService.getProducts({
        page, sort, ...(category && { category }),
        ...(search && { search }),
        ...(minPrice && { minPrice }),
        ...(maxPrice && { maxPrice }),
        limit: 12,
      }),
  })

  const { data: catData } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoryService.getCategories(),
  })

  const products = data?.data?.products || []
  const pagination = data?.data?.pagination
  const categories = catData?.data?.categories || []

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams)
    if (value) next.set(key, value); else next.delete(key)
    if (key !== 'page') next.delete('page')
    setSearchParams(next)
  }

  const applyPrice = () => {
    const next = new URLSearchParams(searchParams)
    if (priceMin) next.set('minPrice', priceMin); else next.delete('minPrice')
    if (priceMax) next.set('maxPrice', priceMax); else next.delete('maxPrice')
    next.delete('page')
    setSearchParams(next)
    setFilterOpen(false)
  }

  const clearFilters = () => {
    setSearchParams({})
    setPriceMin('')
    setPriceMax('')
  }

  const hasFilters = category || search || minPrice || maxPrice

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {search ? `Results for "${search}"` : 'All Products'}
          </h1>
          {pagination && (
            <p className="text-gray-500 text-sm mt-0.5">{pagination.total} products found</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {hasFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters} className="text-red-500 hover:text-red-600">
              <X className="w-4 h-4" /> Clear filters
            </Button>
          )}
          <Button variant="outline" size="sm" onClick={() => setFilterOpen((o) => !o)} className="md:hidden">
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </Button>
          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setParam('sort', e.target.value)}
              className="appearance-none pl-3 pr-8 py-2 text-sm border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Filters sidebar */}
        <aside className={`${filterOpen ? 'block' : 'hidden'} md:block w-full md:w-56 shrink-0`}>
          <div className="bg-white rounded-xl border border-gray-200 p-4 sticky top-20 space-y-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Categories</h3>
              <div className="space-y-1">
                <button
                  onClick={() => setParam('category', '')}
                  className={`w-full text-left text-sm px-2 py-1.5 rounded-lg transition-colors ${!category ? 'bg-orange-50 text-orange-600 font-medium' : 'hover:bg-gray-50 text-gray-600'}`}
                >
                  All Categories
                </button>
                {categories.map((c: any) => (
                  <button
                    key={c._id}
                    onClick={() => setParam('category', c._id)}
                    className={`w-full text-left text-sm px-2 py-1.5 rounded-lg transition-colors ${category === c._id ? 'bg-orange-50 text-orange-600 font-medium' : 'hover:bg-gray-50 text-gray-600'}`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Price Range</h3>
              <div className="flex gap-2 items-center">
                <input
                  type="number"
                  placeholder="Min"
                  value={priceMin}
                  onChange={(e) => setPriceMin(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-orange-400"
                />
                <span className="text-gray-400 shrink-0">—</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={priceMax}
                  onChange={(e) => setPriceMax(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-orange-400"
                />
              </div>
              <Button size="sm" onClick={applyPrice} className="w-full mt-2">Apply</Button>
            </div>
          </div>
        </aside>

        {/* Products grid */}
        <div className="flex-1 min-w-0">
          {isLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array(12).fill(0).map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="aspect-square rounded-xl" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-8 w-full" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-24">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No products found</h3>
              <p className="text-gray-500 mb-6">Try adjusting your filters or search term</p>
              <Button onClick={clearFilters}>Clear Filters</Button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {products.map((p: any) => <ProductCard key={p._id} product={p} />)}
              </div>

              {/* Pagination */}
              {pagination && pagination.pages > 1 && (
                <div className="flex justify-center gap-2 mt-10">
                  <Button
                    variant="outline" size="sm"
                    disabled={page <= 1}
                    onClick={() => setParam('page', String(page - 1))}
                  >← Prev</Button>
                  {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
                    <Button
                      key={p}
                      variant={p === page ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setParam('page', String(p))}
                    >{p}</Button>
                  ))}
                  <Button
                    variant="outline" size="sm"
                    disabled={page >= pagination.pages}
                    onClick={() => setParam('page', String(page + 1))}
                  >Next →</Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
