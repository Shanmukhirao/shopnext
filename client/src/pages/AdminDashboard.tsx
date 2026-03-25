import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  LayoutDashboard, Package, ShoppingCart as OrderIcon, Users, DollarSign,
  Plus, Edit, Trash2, ChevronRight, BarChart2, X, Menu
} from 'lucide-react'
import { productService, categoryService, orderService } from '@/services'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogHeader, DialogTitle, DialogContent, DialogFooter } from '@/components/ui/dialog'
import { Skeleton } from '@/components/ui/skeleton'

type AdminTab = 'dashboard' | 'products' | 'orders' | 'categories'

const STATUS_COLORS: Record<string, string> = {
  pending: 'secondary',
  confirmed: 'default',
  processing: 'default',
  shipped: 'outline',
  delivered: 'success',
  cancelled: 'destructive',
}

export default function AdminDashboard() {
  const [tab, setTab] = useState<AdminTab>('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [productModal, setProductModal] = useState<{ open: boolean; editing?: any }>({ open: false })
  const [form, setForm] = useState<Record<string, string>>({})
  const queryClient = useQueryClient()

  const { data: statsData, isLoading: statsLoading } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: () => productService.getAdminStats(),
  })

  const { data: productsData, isLoading: productsLoading } = useQuery({
    queryKey: ['admin-products'],
    queryFn: () => productService.getProducts({ limit: 50 }),
    enabled: tab === 'products',
  })

  const { data: ordersData, isLoading: ordersLoading } = useQuery({
    queryKey: ['admin-orders'],
    queryFn: () => orderService.getAllOrders(),
    enabled: tab === 'orders',
  })

  const { data: catsData } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoryService.getCategories(),
  })

  const saveMutation = useMutation({
    mutationFn: () => {
      const payload = {
        name: form.name,
        description: form.description,
        price: Number(form.price),
        discountPrice: form.discountPrice ? Number(form.discountPrice) : undefined,
        stock: Number(form.stock),
        category: form.category,
        brand: form.brand,
        unit: form.unit,
        isFeatured: form.isFeatured === 'true',
        images: form.images ? form.images.split(',').map((s) => s.trim()) : [],
      }
      if (productModal.editing) return productService.updateProduct(productModal.editing._id, payload)
      return productService.createProduct(payload)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-products'] })
      queryClient.invalidateQueries({ queryKey: ['admin-stats'] })
      setProductModal({ open: false })
      setForm({})
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => productService.deleteProduct(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-products'] })
      queryClient.invalidateQueries({ queryKey: ['admin-stats'] })
    },
  })

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      orderService.updateOrderStatus(id, status),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-orders'] }),
  })

  const openEdit = (product: any) => {
    setForm({
      name: product.name,
      description: product.description,
      price: String(product.price),
      discountPrice: product.discountPrice ? String(product.discountPrice) : '',
      stock: String(product.stock),
      category: typeof product.category === 'object' ? product.category._id : product.category,
      brand: product.brand || '',
      unit: product.unit || '',
      isFeatured: String(product.isFeatured),
      images: product.images.join(', '),
    })
    setProductModal({ open: true, editing: product })
  }

  const stats = statsData?.data?.stats
  const products = productsData?.data?.products || []
  const orders = ordersData?.data?.orders || []
  const categories = catsData?.data?.categories || []

  const NAV = [
    { id: 'dashboard' as AdminTab, icon: <LayoutDashboard className="w-4 h-4" />, label: 'Dashboard' },
    { id: 'products' as AdminTab, icon: <Package className="w-4 h-4" />, label: 'Products' },
    { id: 'orders' as AdminTab, icon: <OrderIcon className="w-4 h-4" />, label: 'Orders' },
    { id: 'categories' as AdminTab, icon: <BarChart2 className="w-4 h-4" />, label: 'Categories' },
  ]

  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-gray-50">
      {/* Sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-30 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed md:sticky top-16 h-[calc(100vh-4rem)] z-40 md:z-auto w-56 bg-white border-r border-gray-200 flex flex-col transition-transform duration-200 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="p-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-900 flex items-center gap-2">
            <div className="w-7 h-7 bg-orange-500 rounded-md flex items-center justify-center">
              <LayoutDashboard className="w-4 h-4 text-white" />
            </div>
            Admin Panel
          </h2>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => { setTab(n.id); setSidebarOpen(false) }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${tab === n.id ? 'bg-orange-50 text-orange-600' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              {n.icon} {n.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex-1 min-w-0">
        {/* Top bar */}
        <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3 md:hidden">
          <button onClick={() => setSidebarOpen(true)} className="p-1.5 rounded-md hover:bg-gray-100">
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="font-semibold text-gray-900 capitalize">{tab}</h1>
        </div>

        <div className="p-4 sm:p-6">
          {/* Dashboard tab */}
          {tab === 'dashboard' && (
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard Overview</h1>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {[
                  { label: 'Total Products', value: stats?.totalProducts, icon: <Package className="w-6 h-6 text-blue-500" />, bg: 'bg-blue-50' },
                  { label: 'Total Orders', value: stats?.totalOrders, icon: <OrderIcon className="w-6 h-6 text-orange-500" />, bg: 'bg-orange-50' },
                  { label: 'Total Users', value: stats?.totalUsers, icon: <Users className="w-6 h-6 text-green-500" />, bg: 'bg-green-50' },
                  { label: 'Revenue (Paid)', value: stats?.totalRevenue ? `₹${stats.totalRevenue.toLocaleString()}` : '₹0', icon: <DollarSign className="w-6 h-6 text-purple-500" />, bg: 'bg-purple-50' },
                ].map((c) => (
                  <div key={c.label} className="bg-white rounded-xl border border-gray-200 p-5">
                    <div className={`w-12 h-12 ${c.bg} rounded-xl flex items-center justify-center mb-3`}>
                      {c.icon}
                    </div>
                    {statsLoading ? (
                      <Skeleton className="h-8 w-20 mb-1" />
                    ) : (
                      <p className="text-2xl font-bold text-gray-900">{c.value ?? 0}</p>
                    )}
                    <p className="text-sm text-gray-500">{c.label}</p>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { label: 'Add New Product', action: () => { setTab('products'); setProductModal({ open: true }) } },
                    { label: 'View All Orders', action: () => setTab('orders') },
                    { label: 'Manage Categories', action: () => setTab('categories') },
                  ].map((a) => (
                    <button key={a.label} onClick={a.action}
                      className="flex items-center justify-between px-4 py-3 rounded-xl bg-gray-50 hover:bg-orange-50 text-sm font-medium text-gray-700 hover:text-orange-600 transition-colors border border-gray-200">
                      {a.label} <ChevronRight className="w-4 h-4" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Products tab */}
          {tab === 'products' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Products</h1>
                <Button onClick={() => { setForm({}); setProductModal({ open: true }) }} size="sm">
                  <Plus className="w-4 h-4" /> Add Product
                </Button>
              </div>

              {productsLoading ? (
                <div className="space-y-3">
                  {Array(5).fill(0).map((_, i) => <Skeleton key={i} className="h-16 rounded-xl" />)}
                </div>
              ) : (
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                          {['Product', 'Category', 'Price', 'Stock', 'Featured', 'Actions'].map((h) => (
                            <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {products.length === 0 ? (
                          <tr><td colSpan={6} className="px-4 py-8 text-center text-gray-400">No products yet</td></tr>
                        ) : products.map((p: any) => (
                          <tr key={p._id} className="hover:bg-gray-50">
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-3">
                                <img src={p.images[0] || `https://placehold.co/40x40?text=${encodeURIComponent(p.name)}`}
                                  alt="" className="w-10 h-10 rounded-lg object-cover bg-gray-100"
                                  onError={(e) => { (e.target as HTMLImageElement).src = `https://placehold.co/40x40?text=${encodeURIComponent(p.name)}`; }} />
                                <span className="font-medium text-gray-900 max-w-[200px] truncate">{p.name}</span>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-gray-500">{typeof p.category === 'object' ? p.category.name : '—'}</td>
                            <td className="px-4 py-3">
                              <span className="font-semibold text-gray-900">₹{(p.discountPrice ?? p.price).toLocaleString()}</span>
                              {p.discountPrice && <span className="text-xs text-gray-400 line-through ml-1">₹{p.price}</span>}
                            </td>
                            <td className="px-4 py-3">
                              <Badge variant={p.stock > 10 ? 'success' : p.stock > 0 ? 'default' : 'destructive'}>
                                {p.stock}
                              </Badge>
                            </td>
                            <td className="px-4 py-3">
                              {p.isFeatured ? <Badge>Yes</Badge> : <Badge variant="secondary">No</Badge>}
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-1">
                                <button onClick={() => openEdit(p)} className="p-1.5 rounded hover:bg-blue-50 text-blue-500 hover:text-blue-600">
                                  <Edit className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => { if (confirm('Delete this product?')) deleteMutation.mutate(p._id) }}
                                  className="p-1.5 rounded hover:bg-red-50 text-red-400 hover:text-red-600"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Orders tab */}
          {tab === 'orders' && (
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-6">All Orders</h1>
              {ordersLoading ? (
                <div className="space-y-3">{Array(5).fill(0).map((_, i) => <Skeleton key={i} className="h-16 rounded-xl" />)}</div>
              ) : (
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                          {['Order ID', 'Customer', 'Items', 'Total', 'Status', 'Update Status'].map((h) => (
                            <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {orders.length === 0 ? (
                          <tr><td colSpan={6} className="px-4 py-8 text-center text-gray-400">No orders yet</td></tr>
                        ) : orders.map((o: any) => (
                          <tr key={o._id} className="hover:bg-gray-50">
                            <td className="px-4 py-3 font-mono text-xs text-gray-500">#{o._id.slice(-8).toUpperCase()}</td>
                            <td className="px-4 py-3">
                              <p className="font-medium text-gray-900">{o.shippingAddress?.fullName || 'N/A'}</p>
                              <p className="text-gray-400 text-xs">{o.shippingAddress?.phone}</p>
                            </td>
                            <td className="px-4 py-3 text-gray-500">{o.items?.length} items</td>
                            <td className="px-4 py-3 font-semibold text-gray-900">₹{o.total?.toLocaleString()}</td>
                            <td className="px-4 py-3">
                              <Badge variant={(STATUS_COLORS[o.status] as any) || 'secondary'}>
                                {o.status}
                              </Badge>
                            </td>
                            <td className="px-4 py-3">
                              <select
                                value={o.status}
                                onChange={(e) => statusMutation.mutate({ id: o._id, status: e.target.value })}
                                className="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-orange-400"
                              >
                                {['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'].map((s) => (
                                  <option key={s} value={s}>{s}</option>
                                ))}
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Categories tab */}
          {tab === 'categories' && (
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-6">Categories</h1>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {categories.map((c: any) => (
                  <div key={c._id} className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-4">
                    <img src={c.image} alt={c.name} className="w-12 h-12 rounded-xl object-cover bg-gray-100"
                      onError={(e) => { (e.target as HTMLImageElement).src = `https://placehold.co/48x48?text=${encodeURIComponent(c.name[0])}`; }} />
                    <div>
                      <p className="font-semibold text-gray-900">{c.name}</p>
                      <p className="text-xs text-gray-400">{c.slug}</p>
                    </div>
                  </div>
                ))}
                {categories.length === 0 && (
                  <div className="col-span-3 text-center py-12 text-gray-400">
                    No categories. Run the seed script to add categories.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Product Modal */}
      <Dialog open={productModal.open} onClose={() => setProductModal({ open: false })}>
        <DialogHeader>
          <DialogTitle>{productModal.editing ? 'Edit Product' : 'Add New Product'}</DialogTitle>
        </DialogHeader>
        <DialogContent>
          <div className="space-y-3">
            {[
              { key: 'name', label: 'Product Name *', placeholder: 'e.g. Fresh Tomatoes' },
              { key: 'price', label: 'Price (₹) *', placeholder: '99', type: 'number' },
              { key: 'discountPrice', label: 'Discount Price (₹)', placeholder: '79', type: 'number' },
              { key: 'stock', label: 'Stock Qty *', placeholder: '100', type: 'number' },
              { key: 'brand', label: 'Brand', placeholder: 'e.g. Fresh Farm' },
              { key: 'unit', label: 'Unit', placeholder: 'e.g. kg, piece, litre' },
            ].map((f) => (
              <div key={f.key}>
                <label className="block text-xs font-medium text-gray-600 mb-1">{f.label}</label>
                <Input
                  type={f.type || 'text'}
                  placeholder={f.placeholder}
                  value={form[f.key] || ''}
                  onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                />
              </div>
            ))}

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Category *</label>
              <select
                value={form.category || ''}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="">Select category…</option>
                {categories.map((c: any) => (
                  <option key={c._id} value={c._id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Description *</label>
              <textarea
                rows={3}
                placeholder="Product description..."
                value={form.description || ''}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Image URLs (comma-separated)</label>
              <Input
                placeholder="https://example.com/img1.jpg, https://..."
                value={form.images || ''}
                onChange={(e) => setForm({ ...form, images: e.target.value })}
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="featured"
                checked={form.isFeatured === 'true'}
                onChange={(e) => setForm({ ...form, isFeatured: String(e.target.checked) })}
                className="rounded accent-orange-500"
              />
              <label htmlFor="featured" className="text-sm text-gray-700">Mark as Featured</label>
            </div>
          </div>
        </DialogContent>
        <DialogFooter>
          <Button variant="outline" onClick={() => setProductModal({ open: false })}>Cancel</Button>
          <Button
            onClick={() => saveMutation.mutate()}
            loading={saveMutation.isPending}
            disabled={!form.name || !form.price || !form.stock || !form.category}
          >
            {productModal.editing ? 'Save Changes' : 'Create Product'}
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
  )
}
