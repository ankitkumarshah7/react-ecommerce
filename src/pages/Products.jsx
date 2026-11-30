import Sidebar from '../components/Sidebar.jsx'
import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import {
  ShoppingBag,
  LayoutDashboard,
  Search,
  Package,
  Star,
  SlidersHorizontal,
  RefreshCw,
  AlertCircle,
} from 'lucide-react'

function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('default')

  // Fetch products from API
  const fetchProducts = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await axios.get(
        'https://fakestoreapi.com/products'
      )

      setProducts(response.data)
    } catch (err) {
      setError(
        'Unable to load products. Please check your internet connection and try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  // Get product categories
  const categories = useMemo(() => {
    return [...new Set(products.map((product) => product.category))]
  }, [products])

  // Search, filter and sort products
  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase())

      const matchesCategory =
        category === 'all' || product.category === category

      return matchesSearch && matchesCategory
    })

    if (sort === 'low-high') {
      result.sort((a, b) => a.price - b.price)
    } else if (sort === 'high-low') {
      result.sort((a, b) => b.price - a.price)
    } else if (sort === 'rating') {
      result.sort((a, b) => b.rating.rate - a.rating.rate)
    }

    return result
  }, [products, search, category, sort])

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Area */}
      <main className="md:ml-64">

        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-5 md:px-9 py-5 flex items-center justify-between">

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Products
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Manage and explore your store products.
            </p>
          </div>

          <Link
            to="/dashboard"
            className="text-sm font-semibold text-purple-600 hover:text-purple-800"
          >
            Back to Dashboard
          </Link>

        </header>

        <div className="p-5 md:p-9">

          {/* Page Title */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">

            <div>
              <h3 className="text-xl font-bold text-slate-900">
                All Products
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                Browse and search your product collection.
              </p>
            </div>

            <div className="bg-purple-50 text-purple-700 px-4 py-2 rounded-xl text-sm font-semibold">
              {products.length} Products Available
            </div>

          </div>

          {/* Search and Filters */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 md:p-5 mb-7 shadow-sm">

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              {/* Search */}
              <div className="relative md:col-span-1">

                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100"
                />

              </div>

              {/* Category Filter */}
              <div className="relative">

                <SlidersHorizontal
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />

                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl bg-white outline-none focus:border-purple-500"
                >
                  <option value="all">All Categories</option>

                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}

                </select>
              </div>

              {/* Sort */}
              <div>

                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-white outline-none focus:border-purple-500"
                >
                  <option value="default">Sort: Default</option>
                  <option value="low-high">Price: Low to High</option>
                  <option value="high-low">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>

              </div>

            </div>

            {/* Clear Filters */}
            <div className="flex justify-end mt-4">

              <button
                onClick={() => {
                  setSearch('')
                  setCategory('all')
                  setSort('default')
                }}
                className="text-sm font-semibold text-purple-600 hover:text-purple-800"
              >
                Clear Filters
              </button>

            </div>

          </div>

          {/* Loading */}
          {loading && (
            <div className="bg-white rounded-2xl p-16 text-center border border-slate-200">

              <RefreshCw
                className="animate-spin text-purple-600 mx-auto mb-4"
                size={35}
              />

              <p className="text-slate-600 font-medium">
                Loading products...
              </p>

            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="bg-white rounded-2xl p-10 text-center border border-red-100">

              <AlertCircle
                className="text-red-500 mx-auto mb-3"
                size={35}
              />

              <p className="text-red-600 mb-5">
                {error}
              </p>

              <button
                onClick={fetchProducts}
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl"
              >
                Try Again
              </button>

            </div>
          )}

          {/* Product Grid */}
          {!loading && !error && (
            <>

              <p className="text-sm text-slate-500 mb-5">
                Showing {filteredProducts.length} products
              </p>

              {filteredProducts.length === 0 ? (

                <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">

                  <Package
                    size={40}
                    className="mx-auto text-slate-300 mb-3"
                  />

                  <h3 className="font-bold text-slate-800">
                    No products found
                  </h3>

                  <p className="text-sm text-slate-500 mt-2">
                    Try changing your search or filters.
                  </p>

                </div>

              ) : (

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">

                  {filteredProducts.map((product) => (

                    /* Clickable Product Card */
                    <Link
                      to={`/products/${product.id}`}
                      key={product.id}
                      className="block bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
                    >

                      {/* Product Image */}
                      <div className="h-56 bg-white flex items-center justify-center p-7">

                        <img
                          src={product.image}
                          alt={product.title}
                          className="h-full max-w-full object-contain"
                        />

                      </div>

                      {/* Product Information */}
                      <div className="p-5 border-t border-slate-100">

                        <p className="text-xs font-semibold text-purple-600 uppercase mb-2">
                          {product.category}
                        </p>

                        <h3 className="font-semibold text-slate-800 leading-6 h-12 overflow-hidden">
                          {product.title}
                        </h3>

                        {/* Rating */}
                        <div className="flex items-center gap-1 mt-3 text-amber-500">

                          <Star size={16} fill="currentColor" />

                          <span className="text-sm font-semibold text-slate-700">
                            {product.rating.rate}
                          </span>

                          <span className="text-xs text-slate-400">
                            ({product.rating.count} reviews)
                          </span>

                        </div>

                        {/* Price and Availability */}
                        <div className="flex items-center justify-between mt-5">

                          <span className="text-xl font-bold text-slate-900">
                            ${product.price.toFixed(2)}
                          </span>

                          <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-3 py-2 rounded-lg">
                            Available
                          </span>

                        </div>

                        <p className="text-sm text-purple-600 font-semibold mt-4">
                          View Product Details →
                        </p>

                      </div>

                    </Link>

                  ))}

                </div>

              )}

            </>
          )}

        </div>
      </main>
    </div>
  )
}

export default Products
