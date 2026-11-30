import Sidebar from '../components/Sidebar.jsx'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  LogOut,
  ArrowLeft,
  CreditCard,
  CheckCircle,
  ShoppingBag,
} from 'lucide-react'

function Checkout() {
  const navigate = useNavigate()

  const [cart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('shopadmin_cart') || '[]')
    } catch {
      return []
    }
  })

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    payment: 'Cash on Delivery',
  })

  const [error, setError] = useState('')

  // Calculate order amount
  const subtotal = cart.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  )

  const discount = subtotal * 0.10
  const tax = (subtotal - discount) * 0.05
  const total = subtotal - discount + tax

  // Handle form input
  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  // Place order
  const handlePlaceOrder = (e) => {
    e.preventDefault()
    setError('')

    if (cart.length === 0) {
      setError('Your shopping cart is empty.')
      return
    }

    if (!/^[0-9]{10}$/.test(formData.phone.trim())) {
      setError('Please enter a valid 10-digit phone number.')
      return
    }

    if (!/^[0-9]{6}$/.test(formData.postalCode.trim())) {
      setError('Please enter a valid 6-digit postal code.')
      return
    }

    const newOrder = {
      id: `ORD-${Date.now()}`,
      customer: formData,
      products: cart,
      subtotal,
      discount,
      tax,
      total,
      status: 'Pending',
      date: new Date().toLocaleString(),
    }

    try {
      const existingOrders = JSON.parse(
        localStorage.getItem('shopadmin_orders') || '[]'
      )

      existingOrders.push(newOrder)

      localStorage.setItem(
        'shopadmin_orders',
        JSON.stringify(existingOrders)
      )

      // Clear shopping cart after successful order
      localStorage.removeItem('shopadmin_cart')

      navigate('/orders', {
        state: { orderPlaced: true, orderId: newOrder.id },
      })
    } catch (err) {
      console.error('Order saving failed:', err)
      setError('Unable to place your order. Please try again.')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('shopadmin_user')
    navigate('/login')
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-5">
        <div className="bg-white p-10 rounded-2xl text-center border border-slate-200 max-w-md w-full">
          <ShoppingBag size={55} className="mx-auto text-slate-300 mb-5" />
          <h2 className="text-2xl font-bold text-slate-800">
            Your cart is empty
          </h2>
          <p className="text-slate-500 mt-3 mb-6">
            Add products before proceeding to checkout.
          </p>
          <Link
            to="/products"
            className="inline-block bg-purple-600 text-white px-6 py-3 rounded-xl"
          >
            Explore Products
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* Sidebar */}
     <Sidebar />

      {/* Main Content */}
      <main className="flex-1 p-5 md:p-8">

        <div className="mb-8">
          <p className="text-sm text-slate-500">Pages / Checkout</p>
          <h2 className="text-3xl font-bold text-slate-800 mt-2">
            Checkout
          </h2>
          <p className="text-slate-500 mt-1">
            Enter your details to complete your order.
          </p>
        </div>

        <Link
          to="/cart"
          className="inline-flex items-center gap-2 text-purple-700 font-semibold mb-6"
        >
          <ArrowLeft size={18} />
          Back to Cart
        </Link>

        <form
          onSubmit={handlePlaceOrder}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >

          {/* Customer Information */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 md:p-8">

            <h3 className="text-xl font-bold text-slate-800 mb-6">
              Customer Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@gmail.com"
                  required
                  className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit phone number"
                  required
                  maxLength={10}
                  className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Postal Code
                </label>
                <input
                  type="text"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                  placeholder="6-digit postal code"
                  required
                  maxLength={6}
                  className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-purple-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold mb-2">
                  Delivery Address
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="House number, street and area"
                  required
                  rows={3}
                  className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-purple-500 resize-none"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold mb-2">
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter your city"
                  required
                  className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-purple-500"
                />
              </div>

            </div>

            {/* Payment Method */}
            <div className="mt-8">
              <h3 className="text-xl font-bold text-slate-800 mb-4">
                Payment Method
              </h3>

              <label className="flex items-center gap-3 border border-purple-200 bg-purple-50 rounded-xl p-4 cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  value="Cash on Delivery"
                  checked={formData.payment === 'Cash on Delivery'}
                  onChange={handleChange}
                />
                <div>
                  <p className="font-semibold text-slate-800">
                    Cash on Delivery
                  </p>
                  <p className="text-sm text-slate-500">
                    Pay when your order arrives.
                  </p>
                </div>
              </label>

              <label className="flex items-center gap-3 border border-slate-200 rounded-xl p-4 mt-3 cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  value="Card / UPI (Demo)"
                  checked={formData.payment === 'Card / UPI (Demo)'}
                  onChange={handleChange}
                />
                <div>
                  <p className="font-semibold text-slate-800">
                    Card / UPI (Demo)
                  </p>
                  <p className="text-sm text-slate-500">
                    Demo selection only. No real payment is processed.
                  </p>
                </div>
                <CreditCard size={22} className="ml-auto text-purple-600" />
              </label>
            </div>

            {error && (
              <p className="text-red-600 text-sm mt-5">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full mt-7 bg-purple-600 text-white py-4 rounded-xl font-semibold hover:bg-purple-700"
            >
              Place Order
            </button>

          </div>

          {/* Order Summary */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 h-fit">

            <h3 className="text-xl font-bold text-slate-800 mb-6">
              Order Summary
            </h3>

            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between gap-3 text-sm">
                  <span className="text-slate-600">
                    {item.title} × {item.quantity}
                  </span>
                  <span className="font-semibold whitespace-nowrap">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-200 mt-5 pt-5 space-y-4 text-sm">

              <div className="flex justify-between">
                <span className="text-slate-500">Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">Discount (10%)</span>
                <span className="text-green-600">
                  -${discount.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">Tax (5%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>

              <div className="border-t border-slate-200 pt-4 flex justify-between items-center">
                <span className="font-bold text-slate-800">Total</span>
                <span className="text-2xl font-extrabold text-purple-700">
                  ${total.toFixed(2)}
                </span>
              </div>

            </div>

            <div className="mt-6 bg-purple-50 rounded-xl p-4 text-sm text-purple-700 flex gap-2">
              <CheckCircle size={20} />
              Your order information will be saved after placing the order.
            </div>

          </div>
        </form>
      </main>
    </div>
  )
}

export default Checkout
