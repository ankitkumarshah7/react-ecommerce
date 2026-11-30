
import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  ClipboardList,
  User,
  LogOut,
  Store,
} from 'lucide-react'

function Sidebar() {
  const navigate = useNavigate()

  const [cartCount] = useState(() => {
    try {
      const cart = JSON.parse(
        localStorage.getItem('shopadmin_cart') || '[]'
      )

      return cart.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
      )
    } catch {
      return 0
    }
  })

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: LayoutDashboard,
    },
    {
      name: 'Products',
      path: '/products',
      icon: Package,
    },
    {
      name: 'Shopping Cart',
      path: '/cart',
      icon: ShoppingCart,
      badge: cartCount,
    },
    {
      name: 'Orders',
      path: '/orders',
      icon: ClipboardList,
    },
    {
      name: 'Profile',
      path: '/profile',
      icon: User,
    },
  ]

  const handleLogout = () => {
    localStorage.removeItem('shopadmin_user')
    navigate('/login')
  }

  return (
    <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col p-5 min-h-screen shrink-0">

      {/* Logo */}
      <div className="flex items-center gap-2 text-2xl font-extrabold text-purple-700 mb-10">
        <Store size={28} />
        ShopAdmin
      </div>

      {/* Menu Heading */}
      <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 px-3">
        Main Menu
      </p>

      {/* Navigation */}
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition ${
                  isActive
                    ? 'bg-purple-50 text-purple-700'
                    : 'text-slate-600 hover:bg-purple-50 hover:text-purple-700'
                }`
              }
            >
              <Icon size={20} />

              <span>{item.name}</span>

              {item.badge > 0 && (
                <span className="ml-auto bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded-full">
                  {item.badge}
                </span>
              )}
            </NavLink>
          )
        })}
      </nav>

      {/* Bottom Section */}
      <div className="mt-auto">

        <div className="bg-purple-50 rounded-xl p-4 mb-5">
          <p className="text-sm font-semibold text-purple-800">
            Need help?
          </p>

          <p className="text-xs text-purple-600 mt-1">
            Manage your store with ShopAdmin.
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition"
        >
          <LogOut size={20} />
          Logout
        </button>

      </div>
    </aside>
  )
}

export default Sidebar
