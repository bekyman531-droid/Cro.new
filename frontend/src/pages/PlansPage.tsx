import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../contexts/AuthContext'
import { 
  ArrowLeft, 
  TrendingUp, 
  Clock,
  AlertCircle,
  ExternalLink,
  Copy,
  Check
} from 'lucide-react'

interface InvestmentPlan {
  id: string
  title: string
  multiplier: string
  duration: string
  description: string
  gradient: string
  icon: React.ReactNode
}

const PlansPage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)
  const [showDepositInfo, setShowDepositInfo] = useState(false)
  const [copied, setCopied] = useState(false)
  const { user } = useAuth()
  const navigate = useNavigate()

  const depositAddress = 'UQDsnXUp0ug1_lY4WSaKGN_PCLNZ_O26VE6EZK30'

  const plans: InvestmentPlan[] = [
    {
      id: '1',
      title: 'Starter Plan',
      multiplier: '1.5×',
      duration: '1 day',
      description: 'Quick returns with minimal risk',
      gradient: 'from-green-400 to-emerald-600',
      icon: <TrendingUp size={24} />
    },
    {
      id: '2',
      title: 'Growth Plan',
      multiplier: '2×',
      duration: '2 days',
      description: 'Balanced returns for steady growth',
      gradient: 'from-blue-400 to-cyan-600',
      icon: <TrendingUp size={24} />
    },
    {
      id: '3',
      title: 'Premium Plan',
      multiplier: '3×',
      duration: '3 days',
      description: 'Maximum returns for aggressive growth',
      gradient: 'from-purple-400 to-pink-600',
      icon: <TrendingUp size={24} />
    }
  ]

  const handlePlanClick = (planId: string) => {
    setSelectedPlan(planId)
    setShowDepositInfo(true)
  }

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(depositAddress)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleBack = () => {
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleBack}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                <ArrowLeft size={20} />
                <span>Back</span>
              </motion.button>
              <div className="h-8 w-px bg-gray-300"></div>
              <h1 className="text-xl font-bold text-gray-800">Investment Plans</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Choose Your Investment Plan
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Select from our range of investment plans designed to meet different risk appetites and return expectations
          </p>
        </motion.div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                y: -5,
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
              }}
              className="bg-white rounded-2xl shadow-xl card-shadow overflow-hidden"
            >
              <div className={`h-2 bg-gradient-to-r ${plan.gradient}`}></div>
              <div className="p-6">
                <div className={`w-16 h-16 bg-gradient-to-r ${plan.gradient} rounded-xl flex items-center justify-center text-white mb-4 shadow-lg`}>
                  {plan.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{plan.title}</h3>
                <div className="flex items-center space-x-4 mb-3">
                  <span className={`text-3xl font-bold bg-gradient-to-r ${plan.gradient} bg-clip-text text-transparent`}>
                    {plan.multiplier}
                  </span>
                  <span className="text-gray-500">in</span>
                  <span className="text-lg font-semibold text-gray-700">{plan.duration}</span>
                </div>
                <p className="text-gray-600 mb-6">{plan.description}</p>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handlePlanClick(plan.id)}
                  className={`w-full bg-gradient-to-r ${plan.gradient} text-white py-3 px-6 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300`}
                >
                  Select Plan
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Insufficient Balance Modal */}
        {showDepositInfo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowDepositInfo(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="text-yellow-600" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Insufficient Balance</h3>
                <p className="text-gray-600">
                  Deposit USDT first to start investing
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <p className="text-sm text-gray-600 mb-2">Deposit Address:</p>
                <div className="bg-white rounded-lg p-3 font-mono text-xs text-gray-800 break-all border border-gray-300 mb-3">
                  {depositAddress}
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCopyAddress}
                  className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  <span>{copied ? 'Copied!' : 'Copy Address'}</span>
                </motion.button>
              </div>

              <div className="flex space-x-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setShowDepositInfo(false)
                    navigate('/deposit')
                  }}
                  className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-2 px-4 rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  Go to Deposit
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowDepositInfo(false)}
                  className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Information Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-white/80 backdrop-blur-md rounded-2xl p-8 border border-white/20"
        >
          <h3 className="text-xl font-bold text-gray-800 mb-6">How It Works</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-emerald-600 rounded-full flex items-center justify-center text-white mx-auto mb-3">
                <span className="font-bold">1</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Choose Plan</h4>
              <p className="text-gray-600 text-sm">Select the investment plan that suits your goals</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-cyan-600 rounded-full flex items-center justify-center text-white mx-auto mb-3">
                <span className="font-bold">2</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Deposit USDT</h4>
              <p className="text-gray-600 text-sm">Send USDT to your deposit address on TON network</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-600 rounded-full flex items-center justify-center text-white mx-auto mb-3">
                <span className="font-bold">3</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Earn Returns</h4>
              <p className="text-gray-600 text-sm">Receive returns based on your selected plan duration</p>
            </div>
          </div>
        </motion.div>

        {/* Risk Disclaimer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 bg-yellow-50 border border-yellow-200 rounded-xl p-6"
        >
          <div className="flex items-start space-x-3">
            <AlertCircle className="text-yellow-600 mt-1 flex-shrink-0" size={20} />
            <div>
              <h4 className="font-semibold text-yellow-900 mb-2">Risk Disclaimer</h4>
              <p className="text-yellow-800 text-sm">
                Investment involves risk. Past performance does not guarantee future results. 
                Please invest responsibly and only invest what you can afford to lose.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default PlansPage