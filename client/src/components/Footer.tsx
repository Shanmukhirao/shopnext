import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-orange-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <span className="text-white font-bold text-xl">ShopNest</span>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Your One-Stop Destination for Every Category. Fresh products delivered to your door.
            </p>
            <div className="flex gap-3">
              <a href="#" target="_blank" rel="noreferrer"
                className="w-8 h-8 rounded-full bg-gray-800 hover:bg-orange-500 flex items-center justify-center transition-colors text-sm font-bold">
                f
              </a>
              <a href="#" target="_blank" rel="noreferrer"
                className="w-8 h-8 rounded-full bg-gray-800 hover:bg-orange-500 flex items-center justify-center transition-colors text-sm font-bold">
                in
              </a>
            </div>
          </div>

          {/* Account */}
          <div>
            <h3 className="text-white font-semibold mb-4">Account</h3>
            <ul className="space-y-2 text-sm">
              {[
                { to: '/profile',  label: 'My Profile' },
                { to: '/orders',   label: 'My Orders' },
                { to: '/signup',   label: 'Sign Up' },
                { to: '/login',    label: 'Login' },
                { to: '/cart',     label: 'My Cart' },
                { to: '/products', label: 'All Products' },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-orange-400 transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Useful Links</h3>
            <ul className="space-y-2 text-sm">
              {[
                { to: '/about',         label: 'About Us' },
                { to: '/contact',       label: 'Contact Us' },
                { to: '/terms',         label: 'Terms & Conditions' },
                { to: '/privacy',       label: 'Privacy Policy' },
                { to: '/return-policy', label: 'Return Policy' },
                { to: '/refund-policy', label: 'Refund Policy' },
                { to: '/faqs',          label: 'FAQs' },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-orange-400 transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                <span>123 Market Street, Hyderabad, 500049</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-orange-400 shrink-0" />
                <a href="tel:+911234567890" className="hover:text-orange-400">+91 12345 67890</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-orange-400 shrink-0" />
                <a href="mailto:hello@shopnest.in" className="hover:text-orange-400 text-xs">
                  hello@shopnest.in
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-orange-400 shrink-0" />
                <span>9:00 AM - 6:00 PM, Mon–Sat</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <span>© 2026 ShopNest Private Limited. All rights reserved.</span>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-orange-400 transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-orange-400 transition-colors">Terms</Link>
            <Link to="/contact" className="hover:text-orange-400 transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
