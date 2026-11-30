import Sidebar from '../components/Sidebar.jsx'
import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  ClipboardList,
  Search,
  LogOut,
  Eye,
  X,
  CalendarDays,
  User,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react'

function Orders() {
  const navigate = useNavigate()
  const location = useLocation()

  const [orders, setOrders] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('shopadmin_orders') || '[]')
    } catch {
      return []
    }
  })

  const [search, setSearch] = useState('')
  const [selectedOrder, setSelectedOrder] = useState(null)

  // Search orders
  const filteredOrders = orders.filter((order) => {
    const customerName = order.customer?.name || ''

    return (
      order.id?.toLowerCase().includes(search.toLowerCase()) ||
      customerName.toLowerCase().includes(search.toLowerCase())
    )
  })

  // Update order status
  const updateStatus = (orderId, newStatus) => {
    const updatedOrders = orders.map((order) =>
      order.id === orderId
        ? { ...order, status: newStatus }
        : order
    )

    setOrders(updatedOrders)

    localStorage.setItem(
      'shopadmin_orders',
      JSON.stringify(updatedOrders)
    )

    if (selectedOrder?.id === orderId) {
      setSelectedOrder({
        ...selectedOrder,
        status: newStatus,
      })
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('shopadmin_user')
    navigate('/login')
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-700'
      case 'Processing':
        return 'bg-blue-100 text-blue-700'
      default:
        return 'bg-yellow-100 text-yellow-700'
    }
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
            <p className="text-sm text-slate-500">
              Pages / Orders
            </p>

            <h2 className="text-3xl font-bold text-slate-800 mt-1">
              Orders
            </h2>

            <p className="text-slate-500 mt-1">
              Manage and track customer orders
            </p>
          </div>

          <Link
            to="/products"
            className="bg-purple-600 text-white px-5 py-3 rounded-xl hover:bg-purple-700"
          >
            + New Order
          </Link>

        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">

          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <p className="text-slate-500 text-sm">Total Orders</p>
            <h3 className="text-3xl font-bold mt-2">
              {orders.length}
            </h3>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <p className="text-slate-500 text-sm">Pending Orders</p>
            <h3 className="text-3xl font-bold text-yellow-600 mt-2">
              {orders.filter((o) => o.status === 'Pending').length}
            </h3>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <p className="text-slate-500 text-sm">Delivered Orders</p>
            <h3 className="text-3xl font-bold text-green-600 mt-2">
              {orders.filter((o) => o.status === 'Delivered').length}
            </h3>
          </div>

        </div>

        {/* Search */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 mb-6">

          <div className="relative max-w-md">
            <Search
              size={19}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by order ID or customer name..."
              className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-3 outline-none focus:border-purple-500"
            />
          </div>

        </div>

        {/* Orders Table */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">

          <div className="p-5 border-b border-slate-200">
            <h3 className="text-lg font-bold text-slate-800">
              Order History
            </h3>
          </div>

          {filteredOrders.length === 0 ? (

            <div className="text-center p-12">
              <ClipboardList
                size={55}
                className="mx-auto text-slate-300 mb-4"
              />

              <h3 className="font-bold text-xl text-slate-800">
                {orders.length === 0
                  ? 'No orders yet'
                  : 'No matching orders found'}
              </h3>

              <p className="text-slate-500 mt-2">
                {orders.length === 0
                  ? 'Your placed orders will appear here.'
                  : 'Try searching with a different name or order ID.'}
              </p>

              {orders.length === 0 && (
                <Link
                  to="/products"
                  className="inline-block mt-5 bg-purple-600 text-white px-6 py-3 rounded-xl"
                >
                  Explore Products
                </Link>
              )}
            </div>

          ) : (

            <div className="overflow-x-auto">
              <table className="w-full text-left">

                <thead className="bg-slate-50 text-slate-500 text-sm">
                  <tr>
                    <th className="p-4">Order ID</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Amount</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="border-t border-slate-100 hover:bg-slate-50"
                    >

                      <td className="p-4 font-semibold text-purple-700 whitespace-nowrap">
                        {order.id}
                      </td>

                      <td className="p-4">
                        <p className="font-semibold text-slate-800">
                          {order.customer?.name}
                        </p>
                        <p className="text-xs text-slate-400">
                          {order.customer?.email}
                        </p>
                      </td>

                      <td className="p-4 text-sm text-slate-500 whitespace-nowrap">
                        {order.date}
                      </td>

                      <td className="p-4 font-semibold whitespace-nowrap">
                        ${Number(order.total).toFixed(2)}
                      </td>

                      <td className="p-4">
                        <select
                          value={order.status || 'Pending'}
                          onChange={(e) =>
                            updateStatus(order.id, e.target.value)
                          }
                          className={`text-xs font-semibold px-3 py-2 rounded-full border-0 outline-none ${getStatusStyle(order.status)}`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Processing">Processing</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </td>

                      <td className="p-4">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="flex items-center gap-2 text-purple-700 font-semibold hover:text-purple-900"
                        >
                          <Eye size={17} />
                          View
                        </button>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>
            </div>

          )}

        </div>

      </main>

      {/* Order Details Modal */}
      {selectedOrder && (

        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">

          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">

            <div className="flex justify-between items-center p-6 border-b">
              <div>
                <h3 className="text-xl font-bold text-slate-800">
                  Order Details
                </h3>
                <p className="text-sm text-purple-700 mt-1">
                  {selectedOrder.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="p-2 hover:bg-slate-100 rounded-lg"
              >
                <X size={22} />
              </button>
            </div>

            <div className="p-6 space-y-6">

              {/* Customer Details */}
              <div>
                <h4 className="font-bold text-slate-800 mb-4">
                  Customer Information
                </h4>

                <div className="space-y-3 text-sm text-slate-600">

                  <p className="flex items-center gap-3">
                    <User size={17} />
                    {selectedOrder.customer?.name}
                  </p>

                  <p className="flex items-center gap-3">
                    <Mail size={17} />
                    {selectedOrder.customer?.email}
                  </p>

                  <p className="flex items-center gap-3">
                    <Phone size={17} />
                    {selectedOrder.customer?.phone}
                  </p>

                  <p className="flex items-start gap-3">
                    <MapPin size={17} />
                    {selectedOrder.customer?.address},
                    {' '}{selectedOrder.customer?.city},
                    {' '}{selectedOrder.customer?.postalCode}
                  </p>

                  <p className="flex items-center gap-3">
                    <CalendarDays size={17} />
                    {selectedOrder.date}
                  </p>

                </div>
              </div>

              {/* Ordered Products */}
              <div>
                <h4 className="font-bold text-slate-800 mb-4">
                  Ordered Products
                </h4>

                <div className="space-y-4">
                  {selectedOrder.products?.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 border-b pb-4"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-14 h-14 object-contain bg-slate-50 rounded-lg p-2"
                      />

                      <div className="flex-1">
                        <p className="text-sm font-semibold text-slate-800">
                          {item.title}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                          Quantity: {item.quantity}
                        </p>
                      </div>

                      <p className="font-semibold text-slate-800">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment and Total */}
              <div className="bg-slate-50 rounded-xl p-5 space-y-3 text-sm">

                <div className="flex justify-between">
                  <span>Payment Method</span>
                  <span className="font-semibold">
                    {selectedOrder.customer?.payment}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${Number(selectedOrder.subtotal).toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Discount</span>
                  <span className="text-green-600">
                    -${Number(selectedOrder.discount).toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>${Number(selectedOrder.tax).toFixed(2)}</span>
                </div>

                <div className="border-t pt-3 flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-purple-700">
                    ${Number(selectedOrder.total).toFixed(2)}
                  </span>
                </div>

              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Update Order Status
                </label>

                <select
                  value={selectedOrder.status || 'Pending'}
                  onChange={(e) =>
                    updateStatus(selectedOrder.id, e.target.value)
                  }
                  className="w-full border border-slate-200 rounded-xl p-3 outline-none focus:border-purple-500"
                >
                  <option value="Pending">Pending</option>
                  <option value="Processing">Processing</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>

            </div>

          </div>
        </div>

      )}

    </div>
  )
}

export default Orders
