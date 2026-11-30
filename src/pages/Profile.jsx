import Sidebar from '../components/Sidebar.jsx'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  ClipboardList,
  User,
  LogOut,
  Camera,
  Save,
  RotateCcw,
  Mail,
  Phone,
  ShieldCheck,
  CalendarDays,
} from 'lucide-react'

function Profile() {
  const navigate = useNavigate()

  const savedUser = JSON.parse(
    localStorage.getItem('shopadmin_user') || '{}'
  )

  const [profile, setProfile] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('shopadmin_profile')
      ) || {
        name: savedUser.name || 'Admin User',
        email: savedUser.email || '',
        phone: '',
        role: 'Administrator',
        photo: '',
      }
    } catch {
      return {
        name: savedUser.name || 'Admin User',
        email: savedUser.email || '',
        phone: '',
        role: 'Administrator',
        photo: '',
      }
    }
  })

  const [message, setMessage] = useState('')

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }))

    setMessage('')
  }

  // Save profile
  const handleSave = (e) => {
    e.preventDefault()

    localStorage.setItem(
      'shopadmin_profile',
      JSON.stringify(profile)
    )

    // Keep login user information updated
    localStorage.setItem(
      'shopadmin_user',
      JSON.stringify({
        ...savedUser,
        name: profile.name,
        email: profile.email,
      })
    )

    setMessage('Profile updated successfully!')
  }

  // Reset profile
  const handleReset = () => {
    const defaultProfile = {
      name: savedUser.name || 'Admin User',
      email: savedUser.email || '',
      phone: '',
      role: 'Administrator',
      photo: '',
    }

    setProfile(defaultProfile)
    localStorage.setItem(
      'shopadmin_profile',
      JSON.stringify(defaultProfile)
    )

    setMessage('Profile reset successfully!')
  }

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
        <div className="mb-8">
          <p className="text-sm text-slate-500">
            Pages / Profile
          </p>

          <h2 className="text-3xl font-bold text-slate-800 mt-1">
            My Profile
          </h2>

          <p className="text-slate-500 mt-1">
            Manage your personal information and account settings.
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 mb-6">

          <div className="flex flex-col sm:flex-row items-center gap-5">

            <div className="w-24 h-24 rounded-full bg-purple-100 flex items-center justify-center overflow-hidden">

              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <User size={45} className="text-purple-600" />
              )}

            </div>

            <div className="text-center sm:text-left">
              <h3 className="text-xl font-bold text-slate-800">
                {profile.name || 'Admin User'}
              </h3>

              <p className="text-slate-500 mt-1">
                {profile.role}
              </p>

              <p className="text-sm text-slate-400 mt-1">
                {profile.email}
              </p>
            </div>

            <div className="sm:ml-auto">
              <span className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
                <ShieldCheck size={17} />
                Active Account
              </span>
            </div>

          </div>

        </div>

        {/* Edit Profile */}
        <form
          onSubmit={handleSave}
          className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8"
        >

          <h3 className="text-xl font-bold text-slate-800 mb-6">
            Personal Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Full Name
              </label>

              <div className="relative">
                <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  required
                  className="w-full border border-slate-200 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-purple-500"
                  placeholder="Enter your name"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                  required
                  className="w-full border border-slate-200 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-purple-500"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Phone Number
              </label>

              <div className="relative">
                <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  maxLength={10}
                  className="w-full border border-slate-200 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-purple-500"
                  placeholder="Enter your phone number"
                />
              </div>
            </div>

            {/* Role */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Account Role
              </label>

              <div className="relative">
                <ShieldCheck size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="text"
                  value={profile.role}
                  readOnly
                  className="w-full border border-slate-200 bg-slate-50 rounded-xl py-3 pl-10 pr-4 outline-none"
                />
              </div>
            </div>

            {/* Profile Photo URL */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Profile Photo URL
              </label>

              <div className="relative">
                <Camera size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="url"
                  name="photo"
                  value={profile.photo}
                  onChange={handleChange}
                  className="w-full border border-slate-200 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-purple-500"
                  placeholder="Paste an image URL"
                />
              </div>

              <p className="text-xs text-slate-400 mt-2">
                Enter a public image URL to display your profile photo.
              </p>
            </div>

          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-3 mt-8">

            <button
              type="submit"
              className="flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-purple-700"
            >
              <Save size={18} />
              Save Changes
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="flex items-center gap-2 border border-slate-200 text-slate-600 px-6 py-3 rounded-xl font-semibold hover:bg-slate-50"
            >
              <RotateCcw size={18} />
              Reset
            </button>

          </div>

          {message && (
            <p className="mt-5 text-sm font-semibold text-green-600">
              {message}
            </p>
          )}

        </form>

        {/* Account Information */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 mt-6">

          <h3 className="text-xl font-bold text-slate-800 mb-5">
            Account Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div className="flex items-center gap-3">
              <div className="bg-purple-50 p-3 rounded-xl">
                <CalendarDays className="text-purple-600" />
              </div>

              <div>
                <p className="text-sm text-slate-400">
                  Account Type
                </p>
                <p className="font-semibold text-slate-800">
                  Administrator
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-green-50 p-3 rounded-xl">
                <ShieldCheck className="text-green-600" />
              </div>

              <div>
                <p className="text-sm text-slate-400">
                  Account Status
                </p>
                <p className="font-semibold text-green-600">
                  Active
                </p>
              </div>
            </div>

          </div>

        </div>

      </main>
    </div>
  )
}

export default Profile
