import Sidebar from '../components/Sidebar.jsx'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ShoppingCart,
  LayoutDashboard,
  Package,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  ShoppingBag,
  LogOut,
} from 'lucide-react'

function Cart() {
  const navigate = useNavigate()

  // Load cart directly from localStorage
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('shopadmin_cart') || '[]'
      )
    } catch {
      return []
    }
  })

  // Save updated cart
  const saveCart = (updatedCart) => {
    setCart(updatedCart)
    localStorage.setItem(
      'shopadmin_cart',
      JSON.stringify(updatedCart)
    )
  }

  // Update quantity
  const updateQuantity = (id, change) => {
    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(0, item.quantity + change),
            }
          : item
      )
      .filter((item) => item.quantity > 0)

    saveCart(updatedCart)
  }

  // Remove product
  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id)
    saveCart(updatedCart)
  }

  // Calculate totals
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  const discount = subtotal * 0.10
  const tax = (subtotal - discount) * 0.05
  const total = subtotal - discount + tax

  const handleLogout = () => {
    localStorage.removeItem('shopadmin_user')
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* Sidebar */}
     <Sidebar />

      {/* Main Content */}
      <main className="flex-1 p-5 md:p-8">

        {/* Header */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <div>
            <p className="text-sm text-slate-500">Pages / Cart</p>
            <h2 className="text-3xl font-bold text-slate-800 mt-1">
              Shopping Cart
            </h2>
            <p className="text-slate-500 mt-1">
              Manage your selected products
            </p>
          </div>

          <Link
            to="/products"
            className="flex items-center gap-2 bg-purple-600 text-white px-5 py-3 rounded-xl hover:bg-purple-700"
          >
            <ArrowLeft size={18} />
            Continue Shopping
          </Link>
        </div>

        {cart.length === 0 ? (

          /* Empty Cart */
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <ShoppingBag size={60} className="mx-auto text-slate-300 mb-5" />

            <h3 className="text-xl font-bold text-slate-800">
              Your cart is empty
            </h3>

            <p className="text-slate-500 mt-2 mb-6">
              Add some products to your cart to see them here.
            </p>

            <Link
              to="/products"
              className="inline-block bg-purple-600 text-white px-6 py-3 rounded-xl hover:bg-purple-700"
            >
              Explore Products
            </Link>
          </div>

        ) : (

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Products List */}
            <div className="lg:col-span-2 space-y-4">

              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row gap-5 items-center"
                >

                  <div className="w-24 h-24 bg-slate-50 rounded-xl p-3 flex items-center justify-center">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>

                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="font-semibold text-slate-800">
                      {item.title}
                    </h3>

                    <p className="text-purple-700 font-bold mt-2">
                      ${Number(item.price).toFixed(2)}
                    </p>

                    <div className="flex items-center justify-center sm:justify-start gap-3 mt-4">

                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-2 border rounded-lg hover:bg-slate-100"
                      >
                        <Minus size={16} />
                      </button>

                      <span className="font-semibold w-6 text-center">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-2 border rounded-lg hover:bg-slate-100"
                      >
                        <Plus size={16} />
                      </button>

                    </div>
                  </div>

                  <div className="text-center sm:text-right">
                    <p className="font-bold text-slate-800">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="flex items-center gap-2 text-red-500 hover:text-red-700 mt-4"
                    >
                      <Trash2 size={17} />
                      Remove
                    </button>
                  </div>

                </div>
              ))}

            </div>

            {/* Order Summary */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 h-fit">

              <h3 className="text-xl font-bold text-slate-800 mb-6">
                Order Summary
              </h3>

              <div className="space-y-4 text-sm">

                <div className="flex justify-between">
                  <span className="text-slate-500">Subtotal</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Discount (10%)</span>
                  <span className="font-semibold text-green-600">
                    -${discount.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Tax (5%)</span>
                  <span className="font-semibold">${tax.toFixed(2)}</span>
                </div>

                <div className="border-t border-slate-200 pt-4 flex justify-between">
                  <span className="font-bold text-slate-800">Total</span>
                  <span className="text-xl font-bold text-purple-700">
                    ${total.toFixed(2)}
                  </span>
                </div>

              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full bg-purple-600 text-white py-3 rounded-xl mt-7 font-semibold hover:bg-purple-700"
              >
                Proceed to Checkout
              </button>

              <p className="text-xs text-slate-400 text-center mt-4">
                Your cart is saved automatically.
              </p>

            </div>
          </div>
        )}

      </main>
    </div>
  )
}

export default Cart
