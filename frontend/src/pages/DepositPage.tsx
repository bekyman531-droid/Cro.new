import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../contexts/AuthContext'
import { apiClient } from '../api/client'
import { 
  ArrowLeft, 
  Copy, 
  Check, 
  AlertCircle, 
  Clock,
  ExternalLink
} from 'lucide-react'

const DepositPage: React.FC = () => {
  const [txid, setTxid] = useState('')
  const [amount, setAmount] = useState('')
  const [copied, setCopied] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [depositAddress, setDepositAddress] = useState('Loading...')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchDepositAddress = async () => {
      try {
        const response = await apiClient.getDepositAddress()
        setDepositAddress(response.address)
      } catch (err) {
        console.error('Failed to fetch deposit address:', err)
        setDepositAddress('UQAaBcDeFgHiJkLmNoPqRsTuVwXyZ123456789AbCdEfGhIjK')
      }
    }
    fetchDepositAddress()
  }, [])

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(depositAddress)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)
    
    try {
      if (txid.trim() && amount) {
        await apiClient.submitDeposit(txid.trim(), parseFloat(amount))
        setSubmitted(true)
        setTxid('')
        setAmount('')
      }
    } catch (err: any) {
      setError(err.message || 'Failed to submit deposit')
    } finally {
      setIsLoading(false)
    }
  }

  const handleBack = () => {
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50 to-emerald-50">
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
              <h1 className="text-xl font-bold text-gray-800">Deposit</h1>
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
          {/* Important Notice */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6 mb-8"
          >
            <div className="flex items-start space-x-3">
              <AlertCircle className="text-blue-600 mt-1 flex-shrink-0" size={24} />
              <div>
                <h3 className="font-semibold text-blue-900 mb-2">Important Notice</h3>
                <p className="text-blue-800 font-medium">
                  Only USDT on the TON Network accepted
                </p>
                <p className="text-blue-700 text-sm mt-1">
                  Deposits from other networks will not be credited.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Deposit Address */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Deposit Address</h3>
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-600 font-medium">TON Network USDT</span>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCopyAddress}
                  className="flex items-center space-x-2 px-3 py-1 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </motion.button>
              </div>
              <div className="bg-white rounded-lg p-4 font-mono text-sm text-gray-800 break-all border border-gray-300">
                {depositAddress}
              </div>
            </div>
          </div>

          {/* TXID Submission Form */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Submit Transaction ID</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Amount (USDT)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="10"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  placeholder="Enter deposit amount"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Transaction ID (TXID)
                </label>
                <input
                  type="text"
                  value={txid}
                  onChange={(e) => setTxid(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  placeholder="Enter your transaction ID"
                  required
                />
              </div>
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 px-6 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
              >
                {isLoading ? 'Submitting...' : 'Submit Transaction'}
              </motion.button>
            </form>
          </div>

          {/* Status Display */}
          {submitted && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-yellow-50 border border-yellow-200 rounded-xl p-6"
            >
              <div className="flex items-center space-x-3">
                <Clock className="text-yellow-600 animate-pulse" size={24} />
                <div>
                  <h4 className="font-semibold text-yellow-900">Status: Pending</h4>
                  <p className="text-yellow-700 text-sm mt-1">
                    Your deposit is being processed. This may take some time to confirm.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Additional Information */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Important Information</h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start space-x-2">
                <span className="text-primary-600 mt-1">•</span>
                <span>Minimum deposit amount: 10 USDT</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-primary-600 mt-1">•</span>
                <span>Only send USDT via TON network</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-primary-600 mt-1">•</span>
                <span>Save your transaction ID for reference</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-primary-600 mt-1">•</span>
                <span>Deposits may take 15-30 minutes to process</span>
              </li>
            </ul>
          </div>

          {/* External Link */}
          <div className="mt-6 text-center">
            <a
              href="https://ton.org"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium transition-colors"
            >
              <span>Learn more about TON Network</span>
              <ExternalLink size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default DepositPage