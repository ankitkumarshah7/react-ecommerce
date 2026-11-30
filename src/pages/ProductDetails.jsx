import Sidebar from '../components/Sidebar.jsx'
import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  ArrowLeft,
  Plus,
  Minus,
  ShoppingBag,
  LogOut,
  CheckCircle,
} from 'lucide-react'

function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')

  // Fetch selected product
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true)
        const response = await axios.get(
          `https://fakestoreapi.com/products/${id}`
        )
        setProduct(response.data)
      } catch (error) {
        console.error('Error fetching product:', error)
        setProduct(null)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  // Add product to cart
  const handleAddToCart = () => {
    if (!product) return

    try {
      const savedCart = JSON.parse(
        localStorage.getItem('shopadmin_cart') || '[]'
      )

      const existingProduct = savedCart.find(
        (item) => item.id === product.id
      )

      let updatedCart

      if (existingProduct) {
        updatedCart = savedCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      } else {
        updatedCart = [
          ...savedCart,
          {
            ...product,
            quantity: quantity,
          },
        ]
      }

      localStorage.setItem(
        'shopadmin_cart',
        JSON.stringify(updatedCart)
      )

      setMessage('Product added to cart successfully!')

    } catch (error) {
      console.error('Error saving cart:', error)
      setMessage('Unable to add product to cart.')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('shopadmin_user')
    navigate('/login')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-purple-700 font-semibold">
        Loading product details...
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h2 className="text-2xl font-bold">Product not found</h2>
        <Link to="/products" className="text-purple-700 font-semibold">
          Back to Products
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col p-5">
        <h1 className="text-2xl font-extrabold text-purple-700 mb-10">
          ShopAdmin
        </h1>

        <nav className="space-y-2">
          <Link to="/dashboard" className="flex items-center gap-3 p-3 rounded-xl text-slate-600 hover:bg-purple-50 hover:text-purple-700">
            <LayoutDashboard size={20} />
            Dashboard
          </Link>

          <Link to="/products" className="flex items-center gap-3 p-3 rounded-xl bg-purple-50 text-purple-700 font-semibold">
            <Package size={20} />
            Products
          </Link>

          <Link to="/cart" className="flex items-center gap-3 p-3 rounded-xl text-slate-600 hover:bg-purple-50 hover:text-purple-700">
            <ShoppingCart size={20} />
            Shopping Cart
          </Link>
        </nav>

        <button
          onClick={handleLogout}
          className="mt-auto flex items-center gap-3 p-3 text-red-500 hover:bg-red-50 rounded-xl"
        >
          <LogOut size={20} />
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 md:p-8">

        <div className="mb-8">
          <p className="text-sm text-slate-500">
            Pages / Products / Product Details
          </p>

          <h2 className="text-3xl font-bold text-slate-800 mt-2">
            Product Details
          </h2>
        </div>

        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-purple-700 font-semibold mb-6"
        >
          <ArrowLeft size={18} />
          Back to Products
        </Link>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Product Image */}
          <div className="bg-slate-50 rounded-2xl p-8 flex items-center justify-center min-h-80">
            <img
              src={product.image}
              alt={product.title}
              className="max-h-80 max-w-full object-contain"
            />
          </div>

          {/* Product Information */}
          <div>
            <span className="inline-block bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-semibold capitalize">
              {product.category}
            </span>

            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mt-5">
              {product.title}
            </h2>

            <p className="text-slate-500 mt-4 leading-7">
              {product.description}
            </p>

            <div className="flex items-center gap-2 mt-5">
              <span className="text-yellow-500">★</span>
              <span className="font-semibold">{product.rating?.rate}</span>
              <span className="text-slate-400">
                ({product.rating?.count} reviews)
              </span>
            </div>

            <h3 className="text-3xl font-extrabold text-purple-700 mt-6">
              ${product.price.toFixed(2)}
            </h3>

            {/* Quantity */}
            <div className="flex items-center gap-4 mt-7">
              <span className="font-semibold text-slate-700">
                Quantity:
              </span>

              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-2 border rounded-lg hover:bg-slate-100"
              >
                <Minus size={18} />
              </button>

              <span className="font-bold text-lg">{quantity}</span>

              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="p-2 border rounded-lg hover:bg-slate-100"
              >
                <Plus size={18} />
              </button>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              className="w-full sm:w-auto mt-8 bg-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-purple-700 flex items-center justify-center gap-2"
            >
              <ShoppingBag size={20} />
              Add to Cart
            </button>

            {message && (
              <p className="mt-4 text-sm text-green-600 flex items-center gap-2">
                <CheckCircle size={18} />
                {message}
              </p>
            )}

            <Link
              to="/cart"
              className="block mt-5 text-purple-700 font-semibold hover:underline"
            >
              View Shopping Cart →
            </Link>

          </div>
        </div>
      </main>
    </div>
  )
}

export default ProductDetails
