
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ShoppingBag,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react'

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')

    if (!email.trim() || !password.trim()) {
      setError('Please enter your email and password.')
      return
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address.')
      return
    }

    if (password.length < 6) {
      setError('Password must contain at least 6 characters.')
      return
    }

    const user = {
      email: email.trim(),
      name: email.split('@')[0],
    }

    localStorage.setItem('shopadmin_user', JSON.stringify(user))
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl min-h-[650px] bg-white rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-2">

        {/* Left Side */}
        <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-violet-700 via-purple-700 to-indigo-800 p-12 text-white">

          <div className="flex items-center gap-3">
            <div className="bg-white/15 p-3 rounded-xl">
              <ShoppingBag size={27} />
            </div>
            <span className="text-2xl font-bold">ShopAdmin</span>
          </div>

          <div>
            <span className="inline-block bg-white/15 text-sm px-4 py-2 rounded-full mb-6">
              Product Management System
            </span>

            <h1 className="text-5xl font-bold leading-tight mb-6">
              Manage your store.
              <br />
              Grow your business.
            </h1>

            <p className="text-purple-100 text-lg leading-8 max-w-md">
              A simple and powerful dashboard to manage products,
              orders, customers and your entire online store.
            </p>

            <div className="mt-10 flex items-center gap-3">
              <ShieldCheck size={22} />
              <span className="text-sm text-purple-100">
                Secure admin access
              </span>
            </div>
          </div>

          <p className="text-purple-200 text-sm">
            © 2026 ShopAdmin. All rights reserved.
          </p>
        </div>

        {/* Right Side */}
        <div className="flex items-center justify-center p-7 sm:p-12">
          <div className="w-full max-w-md">

            <div className="md:hidden flex items-center gap-2 mb-10 text-purple-700">
              <ShoppingBag size={28} />
              <span className="text-2xl font-bold">ShopAdmin</span>
            </div>

            <div className="mb-9">
              <p className="text-sm font-semibold text-purple-600 mb-3">
                WELCOME BACK
              </p>

              <h2 className="text-3xl font-bold text-slate-900 mb-3">
                Sign in to your account
              </h2>

              <p className="text-slate-500">
                Enter your details to access your dashboard.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@example.com"
                    className="w-full pl-12 pr-4 py-3.5 border border-slate-200 rounded-xl outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-semibold text-slate-700">
                    Password
                  </label>
                </div>

                <div className="relative">
                  <Lock
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-12 pr-12 py-3.5 border border-slate-200 rounded-xl outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-purple-600"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {error && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg p-3">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-purple-200 transition"
              >
                Sign In
                <ArrowRight size={19} />
              </button>

            </form>

            <p className="text-center text-sm text-slate-400 mt-10">
              ShopAdmin Product Dashboard
            </p>

          </div>
        </div>

      </div>
    </div>
  )
}

export default Login
