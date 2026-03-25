import { Link, useNavigate } from 'react-router-dom'
import { User, Phone, ShieldCheck, Package, LogOut, ChevronRight } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { Button } from '@/components/ui/button'

export default function ProfilePage() {
  const { user, logout, isAuthenticated } = useAuthStore()
  const navigate = useNavigate()

  if (!isAuthenticated || !user) {
    return (
      <div className="text-center py-24">
        <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <User className="w-10 h-10 text-orange-400" />
        </div>
        <h2 className="text-xl font-semibold text-gray-700 mb-2">You're not logged in</h2>
        <p className="text-gray-400 mb-6">Please log in to view your profile</p>
        <Link to="/login"
          className="inline-flex items-center gap-2 bg-orange-500 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-orange-600 transition-colors">
          Login <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    )
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
        <p className="text-gray-500 text-sm mt-1">Manage your account details</p>
      </div>

      {/* Avatar card */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-4 flex items-center gap-4">
        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center shrink-0">
          <span className="text-orange-600 font-bold text-2xl">
            {(user.name || user.phone || 'U')[0].toUpperCase()}
          </span>
        </div>
        <div>
          <p className="text-lg font-bold text-gray-900">{user.name || 'ShopNest User'}</p>
          <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
            <Phone className="w-3.5 h-3.5" /> {user.phone}
          </p>
          {user.role === 'admin' && (
            <span className="inline-block mt-1 text-xs bg-orange-100 text-orange-600 font-semibold px-2 py-0.5 rounded-full">
              Admin
            </span>
          )}
        </div>
      </div>

      {/* Quick links */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden mb-4">
        {[
          { to: '/orders', icon: <Package className="w-4 h-4 text-orange-500" />, label: 'My Orders', sub: 'View order history' },
          { to: '/cart',   icon: <ShieldCheck className="w-4 h-4 text-green-500" />, label: 'My Cart', sub: 'Items saved in cart' },
        ].map((item, idx) => (
          <Link
            key={item.to}
            to={item.to}
            className={`flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition-colors ${idx > 0 ? 'border-t border-gray-100' : ''}`}
          >
            <div className="w-9 h-9 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
              {item.icon}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">{item.label}</p>
              <p className="text-xs text-gray-400">{item.sub}</p>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300" />
          </Link>
        ))}
        {user.role === 'admin' && (
          <Link
            to="/admin"
            className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition-colors border-t border-gray-100"
          >
            <div className="w-9 h-9 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 text-purple-500" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">Admin Dashboard</p>
              <p className="text-xs text-gray-400">Manage products, orders & categories</p>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300" />
          </Link>
        )}
      </div>

      <Button
        variant="outline"
        onClick={handleLogout}
        className="w-full border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300"
      >
        <LogOut className="w-4 h-4" /> Sign Out
      </Button>
    </div>
  )
}
