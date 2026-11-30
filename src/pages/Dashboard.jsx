import Sidebar from '../components/Sidebar.jsx'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    ClipboardList,
    User,
    LogOut,
    TrendingUp,
    DollarSign,
    Users,
    Clock,
    ArrowUpRight,
    ShoppingBag,
    Eye,
    Plus,
} from 'lucide-react'

function Dashboard() {
    const navigate = useNavigate()

    const [user, setUser] = useState({})
    const [products, setProducts] = useState([])
    const [orders, setOrders] = useState([])
    const [cart, setCart] = useState([])

    // Load dashboard data
    useEffect(() => {
        const savedUser = JSON.parse(
            localStorage.getItem('shopadmin_profile') ||
            localStorage.getItem('shopadmin_user') ||
            '{}'
        )

        const savedOrders = JSON.parse(
            localStorage.getItem('shopadmin_orders') || '[]'
        )

        const savedCart = JSON.parse(
            localStorage.getItem('shopadmin_cart') || '[]'
        )

        setUser(savedUser)
        setOrders(savedOrders)
        setCart(savedCart)

        // Fetch total products
        const fetchProducts = async () => {
            try {
                const response = await fetch(
                    'https://fakestoreapi.com/products'
                )
                const data = await response.json()
                setProducts(data)
            } catch (error) {
                console.error('Error loading products:', error)
            }
        }

        fetchProducts()
    }, [])

    // Calculate dashboard statistics
    const totalRevenue = orders.reduce(
        (total, order) => total + Number(order.total || 0),
        0
    )

    const pendingOrders = orders.filter(
        (order) => order.status === 'Pending'
    ).length

    const totalItemsInCart = cart.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
    )

    // Logout
    const handleLogout = () => {
        localStorage.removeItem('shopadmin_user')
        navigate('/login')
    }

    const formatCurrency = (amount) => {
        return `$${Number(amount).toFixed(2)}`
    }

    const adminName = user.name || 'Admin User'

    return (
        <div className="min-h-screen bg-slate-50 flex">

            {/* Sidebar */}
           <Sidebar />

            {/* Main Content */}
            <main className="flex-1 min-w-0 p-5 md:p-8">

                {/* Top Header */}
                <div className="flex flex-wrap justify-between items-center gap-4 mb-8">

                    <div>
                        <p className="text-sm text-slate-500">
                            Pages / Dashboard
                        </p>

                        <h2 className="text-3xl font-bold text-slate-800 mt-1">
                            Dashboard
                        </h2>

                        <p className="text-slate-500 mt-1">
                            Welcome back, {adminName}!
                        </p>
                    </div>

                    <div className="flex items-center gap-3">

                        <Link
                            to="/profile"
                            className="flex items-center gap-3 bg-white border border-slate-200 rounded-xl px-3 py-2 hover:border-purple-300 transition"
                        >
                            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center overflow-hidden">
                                {user.photo ? (
                                    <img
                                        src={user.photo}
                                        alt="Admin"
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <User size={20} className="text-purple-700" />
                                )}
                            </div>

                            <div className="hidden sm:block text-left">
                                <p className="text-sm font-semibold text-slate-800">
                                    {adminName}
                                </p>
                                <p className="text-xs text-slate-400">
                                    Administrator
                                </p>
                            </div>
                        </Link>

                    </div>

                </div>

                {/* Welcome Banner */}
                <div className="bg-gradient-to-r from-purple-700 to-indigo-600 rounded-2xl p-6 md:p-8 text-white mb-8 flex flex-wrap justify-between items-center gap-6">

                    <div>
                        <p className="text-purple-200 text-sm font-medium">
                            SHOPADMIN OVERVIEW
                        </p>

                        <h2 className="text-2xl md:text-3xl font-bold mt-2">
                            Manage Your Store Easily
                        </h2>

                        <p className="text-purple-100 mt-2 max-w-xl">
                            Track your products, monitor customer orders and manage your online store from one place.
                        </p>

                        <Link
                            to="/products"
                            className="inline-flex items-center gap-2 bg-white text-purple-700 px-5 py-3 rounded-xl font-semibold mt-5 hover:bg-purple-50 transition"
                        >
                            <ShoppingBag size={18} />
                            Explore Products
                        </Link>
                    </div>

                    <div className="hidden lg:flex w-36 h-36 bg-white/10 rounded-full items-center justify-center">
                        <ShoppingBag size={75} className="text-white" />
                    </div>

                </div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
                    {/* Revenue */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                        <div className="flex justify-between items-center">
                            <div className="bg-green-100 p-3 rounded-xl">
                                <DollarSign className="text-green-700" size={23} />
                            </div>
                            <span className="text-xs text-green-600 font-semibold">
                                All Time
                            </span>
                        </div>

                        <p className="text-slate-500 text-sm mt-5">
                            Total Revenue
                        </p>

                        <h3 className="text-3xl font-bold text-slate-800 mt-1">
                            {formatCurrency(totalRevenue)}
                        </h3>

                        <p className="text-xs text-slate-400 mt-4">
                            From placed orders
                        </p>
                    </div>

                    {/* Orders */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                        <div className="flex justify-between items-center">
                            <div className="bg-blue-100 p-3 rounded-xl">
                                <ShoppingCart className="text-blue-700" size={23} />
                            </div>
                            <span className="text-xs text-blue-600 font-semibold">
                                All Time
                            </span>
                        </div>

                        <p className="text-slate-500 text-sm mt-5">
                            Total Orders
                        </p>

                        <h3 className="text-3xl font-bold text-slate-800 mt-1">
                            {orders.length}
                        </h3>

                        <Link
                            to="/orders"
                            className="text-purple-700 text-sm font-semibold mt-4 inline-flex items-center gap-1"
                        >
                            View Orders <ArrowUpRight size={15} />
                        </Link>
                    </div>

                    {/* Products */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                        <div className="flex justify-between items-center">
                            <div className="bg-purple-100 p-3 rounded-xl">
                                <Package className="text-purple-700" size={23} />
                            </div>
                            <span className="text-xs text-green-600 font-semibold flex items-center gap-1">
                                <TrendingUp size={14} />
                                Available
                            </span>
                        </div>

                        <p className="text-slate-500 text-sm mt-5">
                            Total Products
                        </p>

                        <h3 className="text-3xl font-bold text-slate-800 mt-1">
                            {products.length}
                        </h3>

                        <Link
                            to="/products"
                            className="text-purple-700 text-sm font-semibold mt-4 inline-flex items-center gap-1"
                        >
                            View Products <ArrowUpRight size={15} />
                        </Link>
                    </div>


                    {/* Pending Orders */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                        <div className="flex justify-between items-center">
                            <div className="bg-orange-100 p-3 rounded-xl">
                                <Clock className="text-orange-700" size={23} />
                            </div>
                            <span className="text-xs text-orange-600 font-semibold">
                                Requires Attention
                            </span>
                        </div>

                        <p className="text-slate-500 text-sm mt-5">
                            Pending Orders
                        </p>

                        <h3 className="text-3xl font-bold text-slate-800 mt-1">
                            {pendingOrders}
                        </h3>

                        <Link
                            to="/orders"
                            className="text-purple-700 text-sm font-semibold mt-4 inline-flex items-center gap-1"
                        >
                            Manage Orders <ArrowUpRight size={15} />
                        </Link>
                    </div>

                </div>

                {/* Quick Actions */}
                <div className="mb-8">

                    <h3 className="text-xl font-bold text-slate-800 mb-4">
                        Quick Actions
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

                        <Link
                            to="/products"
                            className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-purple-300 hover:shadow-md transition flex items-center gap-4"
                        >
                            <div className="bg-purple-100 p-3 rounded-xl">
                                <Package className="text-purple-700" size={23} />
                            </div>

                            <div>
                                <p className="font-bold text-slate-800">
                                    Browse Products
                                </p>
                                <p className="text-sm text-slate-500 mt-1">
                                    Explore available products
                                </p>
                            </div>
                        </Link>

                        <Link
                            to="/orders"
                            className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-purple-300 hover:shadow-md transition flex items-center gap-4"
                        >
                            <div className="bg-blue-100 p-3 rounded-xl">
                                <ClipboardList className="text-blue-700" size={23} />
                            </div>

                            <div>
                                <p className="font-bold text-slate-800">
                                    Manage Orders
                                </p>
                                <p className="text-sm text-slate-500 mt-1">
                                    View customer orders
                                </p>
                            </div>
                        </Link>

                        <Link
                            to="/profile"
                            className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-purple-300 hover:shadow-md transition flex items-center gap-4"
                        >
                            <div className="bg-green-100 p-3 rounded-xl">
                                <User className="text-green-700" size={23} />
                            </div>

                            <div>
                                <p className="font-bold text-slate-800">
                                    Edit Profile
                                </p>
                                <p className="text-sm text-slate-500 mt-1">
                                    Update admin information
                                </p>
                            </div>
                        </Link>

                    </div>
                </div>

                {/* Recent Orders */}
                <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">

                    <div className="p-5 md:p-6 border-b border-slate-200 flex flex-wrap justify-between items-center gap-3">

                        <div>
                            <h3 className="text-xl font-bold text-slate-800">
                                Recent Orders
                            </h3>
                            <p className="text-sm text-slate-500 mt-1">
                                Latest customer orders
                            </p>
                        </div>

                        <Link
                            to="/orders"
                            className="text-purple-700 font-semibold text-sm flex items-center gap-1 hover:text-purple-900"
                        >
                            View All <ArrowUpRight size={16} />
                        </Link>

                    </div>

                    {orders.length === 0 ? (

                        <div className="text-center py-12 px-5">
                            <ShoppingBag
                                size={50}
                                className="mx-auto text-slate-300 mb-4"
                            />

                            <h4 className="font-bold text-slate-800 text-lg">
                                No Orders Yet
                            </h4>

                            <p className="text-slate-500 text-sm mt-2">
                                Your recent customer orders will appear here.
                            </p>

                            <Link
                                to="/products"
                                className="inline-flex items-center gap-2 bg-purple-600 text-white px-5 py-3 rounded-xl mt-5 hover:bg-purple-700"
                            >
                                <Plus size={17} />
                                Explore Products
                            </Link>
                        </div>

                    ) : (

                        <div className="overflow-x-auto">

                            <table className="w-full text-left">

                                <thead className="bg-slate-50 text-slate-500 text-sm">
                                    <tr>
                                        <th className="px-5 py-4">Order ID</th>
                                        <th className="px-5 py-4">Customer</th>
                                        <th className="px-5 py-4">Date</th>
                                        <th className="px-5 py-4">Amount</th>
                                        <th className="px-5 py-4">Status</th>
                                        <th className="px-5 py-4">Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {[...orders].reverse().slice(0, 5).map((order) => (

                                        <tr
                                            key={order.id}
                                            className="border-t border-slate-100 hover:bg-slate-50"
                                        >

                                            <td className="px-5 py-4 text-sm font-semibold text-purple-700 whitespace-nowrap">
                                                {order.id}
                                            </td>

                                            <td className="px-5 py-4">
                                                <p className="font-semibold text-sm text-slate-800">
                                                    {order.customer?.name || 'Customer'}
                                                </p>
                                                <p className="text-xs text-slate-400">
                                                    {order.customer?.email || ''}
                                                </p>
                                            </td>

                                            <td className="px-5 py-4 text-sm text-slate-500 whitespace-nowrap">
                                                {order.date}
                                            </td>

                                            <td className="px-5 py-4 text-sm font-semibold whitespace-nowrap">
                                                {formatCurrency(order.total)}
                                            </td>

                                            <td className="px-5 py-4">
                                                <span
                                                    className={`text-xs font-semibold px-3 py-2 rounded-full ${order.status === 'Delivered'
                                                            ? 'bg-green-100 text-green-700'
                                                            : order.status === 'Processing'
                                                                ? 'bg-blue-100 text-blue-700'
                                                                : 'bg-yellow-100 text-yellow-700'
                                                        }`}
                                                >
                                                    {order.status || 'Pending'}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4">
                                                <Link
                                                    to="/orders"
                                                    className="text-purple-700 hover:text-purple-900 flex items-center gap-2 text-sm font-semibold"
                                                >
                                                    <Eye size={17} />
                                                    View
                                                </Link>
                                            </td>

                                        </tr>

                                    ))}
                                </tbody>

                            </table>

                        </div>

                    )}

                </div>

                {/* Footer */}
                <footer className="text-center text-sm text-slate-400 mt-8 pb-3">
                    © {new Date().getFullYear()} ShopAdmin. All rights reserved.
                </footer>

            </main>
        </div>
    )
}

export default Dashboard
