import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../contexts/AuthContext'
import { apiClient } from '../api/client'
import { 
  ArrowLeft, 
  Clock,
  AlertCircle,
  DollarSign
} from 'lucide-react'

const WithdrawPage: React.FC = () => {
  const [amount, setAmount] = useState('')
  const [address, setAddress] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { user } = useAuth()
  const navigate = useNavigate()

  const minimumAmount = 20

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    const numAmount = parseFloat(amount)
    
    if (!amount || !address) {
      setError('Please fill in all fields')
      setIsLoading(false)
      return
    }

    if (isNaN(numAmount) || numAmount < minimumAmount) {
      setError(`Minimum withdrawal amount is ${minimumAmount}`)
      setIsLoading(false)
      return
    }

    try {
      await apiClient.submitWithdrawal(numAmount, address)
      setSubmitted(true)
    } catch (err: any) {
      setError(err.message || 'Failed to submit withdrawal request')
    } finally {
      setIsLoading(false)
    }
  }

  const handleBack = () => {
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-cyan-50">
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
              <h1 className="text-xl font-bold text-gray-800">Withdraw</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-xl card-shadow p-8"
        >
          {/* Status Display */}
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="text-center py-12"
            >
              <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="text-yellow-600 animate-pulse" size={40} />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Withdrawal Pending</h2>
              <p className="text-gray-600 mb-6">
                Your withdrawal request is being processed. This may take 24-48 hours to complete.
              </p>
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <div className="grid grid-cols-2 gap-4 text-left">
                  <div>
                    <p className="text-sm text-gray-600">Amount</p>
                    <p className="font-semibold text-gray-800">${amount}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Status</p>
                    <p className="font-semibold text-yellow-600">Pending</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-gray-600">To Address</p>
                    <p className="font-mono text-sm text-gray-800 break-all">{address}</p>
                  </div>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleBack}
                className="mt-8 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
              >
                Back to Dashboard
              </motion.button>
            </motion.div>
          ) : (
            <>
              {/* Important Notice */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-xl p-6 mb-8"
              >
                <div className="flex items-start space-x-3">
                  <AlertCircle className="text-yellow-600 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-semibold text-yellow-900 mb-2">Withdrawal Information</h3>
                    <ul className="text-yellow-800 space-y-1 text-sm">
                      <li>• Minimum withdrawal amount: ${minimumAmount}</li>
                      <li>• Processing time: 24-48 hours</li>
                      <li>• Withdrawals will be sent to your TON wallet</li>
                    </ul>
                  </div>
                </div>
              </motion.div>

              {/* Withdrawal Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Withdrawal Amount (USD)
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <DollarSign className="text-gray-400" size={20} />
                    </div>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      placeholder={`Minimum: $${minimumAmount}`}
                      min={minimumAmount}
                      step="0.01"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    TON Wallet Address
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all font-mono text-sm"
                    placeholder="Enter your TON wallet address"
                    required
                  />
                </div>

                {error && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm"
                  >
                    {error}
                  </motion.div>
                )}

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 text-white py-3 px-6 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
                >
                  {isLoading ? 'Submitting...' : 'Submit Withdrawal Request'}
                </motion.button>
              </form>

              {/* Additional Information */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Important Notes</h3>
                <ul className="space-y-3 text-gray-600 text-sm">
                  <li className="flex items-start space-x-2">
                    <span className="text-primary-600 mt-1">•</span>
                    <span>Double-check your wallet address before submitting</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-primary-600 mt-1">•</span>
                    <span>Withdrawals to incorrect addresses cannot be recovered</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-primary-600 mt-1">•</span>
                    <span>All withdrawals are subject to review and approval</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-primary-600 mt-1">•</span>
                    <span>Processing times may vary depending on network conditions</span>
                  </li>
                </ul>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default WithdrawPage