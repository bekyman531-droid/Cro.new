import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../contexts/AuthContext'
import { apiClient } from '../api/client'
import { 
  ArrowLeft, 
  Users, 
  Copy, 
  Check, 
  Gift,
  Share2,
  UserPlus
} from 'lucide-react'

interface ReferralRecord {
  id: string
  referredUser: string
  date: string
  status: 'active' | 'pending'
}

const ReferralPage: React.FC = () => {
  const [copied, setCopied] = useState(false)
  const [referralLink, setReferralLink] = useState('')
  const [referralHistory, setReferralHistory] = useState<ReferralRecord[]>([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchReferralData = async () => {
      try {
        const [linkData, historyData] = await Promise.all([
          apiClient.getReferralLink(),
          apiClient.getReferralHistory()
        ])
        setReferralLink(linkData.referralLink)
        setReferralHistory(historyData.referrals.map((ref: any) => ({
          id: ref.id.toString(),
          referredUser: ref.referredEmail || 'User',
          date: new Date(ref.referredAt).toLocaleDateString(),
          status: ref.rewardStatus === 'qualified' ? 'active' : 'pending'
        })))
      } catch (error) {
        console.error('Failed to fetch referral data:', error)
        setReferralLink(`${window.location.origin}/signup?ref=${user?.email?.replace('@', '_') || 'user'}`)
        setReferralHistory([])
      } finally {
        setLoading(false)
      }
    }
    fetchReferralData()
  }, [user])

  const handleCopyLink = () => {
    navigator.clipboard.writeText(referralLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Join Bing X Investment Platform',
          text: 'Start investing with Bing X and earn great returns!',
          url: referralLink
        })
      } catch (err) {
        // Fallback to copying if share fails
        handleCopyLink()
      }
    } else {
      handleCopyLink()
    }
  }

  const handleBack = () => {
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-orange-50 to-red-50">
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
              <h1 className="text-xl font-bold text-gray-800">Referral Program</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Referral Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          <div className="bg-white rounded-xl p-6 shadow-lg card-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Referrals</p>
                <p className="text-2xl font-bold text-gray-800">
                  {loading ? '...' : referralHistory.length}
                </p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-red-600 rounded-lg flex items-center justify-center text-white">
                <Users size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg card-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Active Referrals</p>
                <p className="text-2xl font-bold text-gray-800">
                  {loading ? '...' : referralHistory.filter(r => r.status === 'active').length}
                </p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-emerald-600 rounded-lg flex items-center justify-center text-white">
                <UserPlus size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg card-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">This Month</p>
                <p className="text-2xl font-bold text-gray-800">
                  {loading ? '...' : referralHistory.filter(r => {
                    const refDate = new Date(r.date)
                    const now = new Date()
                    return refDate.getMonth() === now.getMonth() && refDate.getFullYear() === now.getFullYear()
                  }).length}
                </p>
              </div>
              <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-cyan-600 rounded-lg flex items-center justify-center text-white">
                <Gift size={24} />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Referral Link Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-2xl shadow-xl card-shadow p-8 mb-8"
        >
          <h3 className="text-xl font-bold text-gray-800 mb-6">Your Referral Link</h3>
          
          <div className="bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200 rounded-xl p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-orange-800">Share this link with friends</span>
              <div className="flex items-center space-x-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleShare}
                  className="flex items-center space-x-2 px-3 py-1 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-sm"
                >
                  <Share2 size={16} />
                  <span>Share</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCopyLink}
                  className="flex items-center space-x-2 px-3 py-1 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </motion.button>
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 font-mono text-sm text-gray-800 break-all border border-gray-300">
              {referralLink}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-800 mb-2">How it works:</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Share your referral link</li>
                <li>• Friends sign up using your link</li>
                <li>• Earn rewards when they invest</li>
              </ul>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-800 mb-2">Benefits:</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Earn commission on referrals</li>
                <li>• Multiple reward tiers</li>
                <li>• Lifetime tracking</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Referral History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-xl card-shadow p-8"
        >
          <h3 className="text-xl font-bold text-gray-800 mb-6">Referral History</h3>
          
          {referralHistory.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">User</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {referralHistory.map((record, index) => (
                    <motion.tr
                      key={record.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                      className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-r from-orange-400 to-red-600 rounded-full flex items-center justify-center text-white font-semibold">
                            {record.referredUser.charAt(0).toUpperCase()}
                          </div>
                          <span className="font-medium text-gray-800">{record.referredUser}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-gray-600">{record.date}</td>
                      <td className="py-4 px-4">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          record.status === 'active' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {record.status === 'active' ? 'Active' : 'Pending'}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-gray-400" size={32} />
              </div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">No referrals yet</h4>
              <p className="text-gray-600">Start sharing your referral link to earn rewards!</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default ReferralPage