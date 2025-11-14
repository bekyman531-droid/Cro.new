import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../contexts/AuthContext'
import { 
  TrendingUp, 
  ArrowDownLeft, 
  ArrowUpRight, 
  Target, 
  Users, 
  User, 
  LogOut,
  Wallet,
  ArrowRight
} from 'lucide-react'

interface DashboardCard {
  title: string
  description: string
  icon: React.ReactNode
  path: string
  gradient: string
}

const DashboardPage: React.FC = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const cards: DashboardCard[] = [
    {
      title: 'Deposit',
      description: 'Add USDT to your account',
      icon: <ArrowDownLeft size={24} />,
      path: '/deposit',
      gradient: 'from-green-400 to-emerald-600'
    },
    {
      title: 'Withdraw',
      description: 'Request withdrawal',
      icon: <ArrowUpRight size={24} />,
      path: '/withdraw',
      gradient: 'from-blue-400 to-cyan-600'
    },
    {
      title: 'Investment Plans',
      description: 'View investment options',
      icon: <Target size={24} />,
      path: '/plans',
      gradient: 'from-purple-400 to-pink-600'
    },
    {
      title: 'Referral',
      description: 'Earn through referrals',
      icon: <Users size={24} />,
      path: '/referral',
      gradient: 'from-orange-400 to-red-600'
    },
    {
      title: 'Profile',
      description: 'Account settings',
      icon: <User size={24} />,
      path: '/profile',
      gradient: 'from-indigo-400 to-purple-600'
    }
  ]

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-primary-50 to-accent-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <motion.div
                animate={{ 
                  backgroundPosition: ['left center', 'right center', 'left center']
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="text-3xl font-bold gradient-bg bg-clip-text text-transparent"
              >
                Bing X
              </motion.div>
              <div className="hidden sm:block h-8 w-px bg-gray-300"></div>
              <div className="hidden sm:flex items-center space-x-2 text-gray-600">
                <Wallet size={20} />
                <span className="font-medium">Dashboard</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="hidden sm:flex items-center space-x-2 text-gray-700">
                <User size={20} />
                <span className="font-medium">Welcome, {user?.name}</span>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
              >
                <LogOut size={18} />
                <span className="hidden sm:inline">Logout</span>
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Welcome to Your Dashboard
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Manage your investments and grow your portfolio with Bing X
          </p>
        </motion.div>

        {/* Navigation Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                y: -5,
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
              }}
              onClick={() => navigate(card.path)}
              className="cursor-pointer"
            >
              <div className="bg-white rounded-2xl p-6 shadow-lg card-shadow hover:shadow-2xl transition-all duration-300">
                <div className={`w-16 h-16 bg-gradient-to-r ${card.gradient} rounded-xl flex items-center justify-center text-white mb-4 shadow-lg`}>
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{card.title}</h3>
                <p className="text-gray-600 mb-4">{card.description}</p>
                <div className="flex items-center text-primary-600 font-semibold">
                  <span>Access</span>
                  <ArrowRight size={16} className="ml-2" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          <div className="bg-white/80 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Active Investments</p>
                <p className="text-2xl font-bold text-gray-800">0</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-600 rounded-lg flex items-center justify-center text-white">
                <TrendingUp size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Deposits</p>
                <p className="text-2xl font-bold text-gray-800">0</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-emerald-600 rounded-lg flex items-center justify-center text-white">
                <ArrowDownLeft size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Referrals</p>
                <p className="text-2xl font-bold text-gray-800">0</p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-red-600 rounded-lg flex items-center justify-center text-white">
                <Users size={24} />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Mobile User Info */}
      <div className="sm:hidden fixed bottom-4 left-4 right-4 bg-white rounded-xl shadow-lg p-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <User size={20} className="text-gray-600" />
          <span className="font-medium text-gray-700">{user?.name}</span>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleLogout}
          className="text-red-600"
        >
          <LogOut size={20} />
        </motion.button>
      </div>
    </div>
  )
}

export default DashboardPage