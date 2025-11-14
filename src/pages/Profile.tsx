import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Bet } from '../types';

const Profile = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'profile' | 'kyc' | 'security' | 'activity'>('profile');

  const recentBets: Bet[] = [
    {
      id: '1',
      userId: user?.id || '',
      type: 'sports',
      game: 'Man Utd vs Arsenal',
      amount: 50,
      odds: 2.5,
      status: 'won',
      result: 125,
      timestamp: new Date(Date.now() - 3600000),
    },
    {
      id: '2',
      userId: user?.id || '',
      type: 'casino',
      game: 'Blackjack',
      amount: 25,
      status: 'lost',
      timestamp: new Date(Date.now() - 7200000),
    },
    {
      id: '3',
      userId: user?.id || '',
      type: 'minigame',
      game: 'Crash',
      amount: 10,
      odds: 3.2,
      status: 'won',
      result: 32,
      timestamp: new Date(Date.now() - 10800000),
    },
  ];

  const handleKycUpload = () => {
    alert('KYC document uploaded successfully! We will review it within 24 hours.');
  };

  return (
    <div className="space-y-6">
      <div className="bg-dark-card rounded-xl p-6 border border-gold/20">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="w-24 h-24 bg-gradient-to-br from-gold to-gold-dark rounded-full flex items-center justify-center text-4xl font-bold text-dark-bg">
            {user?.name[0]}
          </div>
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-bold text-white mb-2">{user?.name}</h1>
            <p className="text-gray-400 mb-2">{user?.email || user?.phone}</p>
            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                user?.kycStatus === 'approved'
                  ? 'bg-green-500/20 text-green-400'
                  : user?.kycStatus === 'rejected'
                  ? 'bg-red-500/20 text-red-400'
                  : 'bg-yellow-500/20 text-yellow-400'
              }`}>
                KYC: {user?.kycStatus.toUpperCase()}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gold/20 text-gold">
                {user?.role.toUpperCase()}
              </span>
            </div>
          </div>
          <button
            onClick={logout}
            className="px-6 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="bg-dark-card rounded-xl border border-gold/20 overflow-hidden">
        <div className="flex border-b border-gold/20 overflow-x-auto">
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-6 py-4 font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'profile'
                ? 'bg-gold text-dark-bg'
                : 'text-gray-400 hover:text-white hover:bg-dark-hover'
            }`}
          >
            👤 Profile
          </button>
          <button
            onClick={() => setActiveTab('kyc')}
            className={`px-6 py-4 font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'kyc'
                ? 'bg-gold text-dark-bg'
                : 'text-gray-400 hover:text-white hover:bg-dark-hover'
            }`}
          >
            🔐 KYC
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`px-6 py-4 font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'security'
                ? 'bg-gold text-dark-bg'
                : 'text-gray-400 hover:text-white hover:bg-dark-hover'
            }`}
          >
            🛡️ Security
          </button>
          <button
            onClick={() => setActiveTab('activity')}
            className={`px-6 py-4 font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'activity'
                ? 'bg-gold text-dark-bg'
                : 'text-gray-400 hover:text-white hover:bg-dark-hover'
            }`}
          >
            📊 Activity
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'profile' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-400 mb-2">Full Name</label>
                  <input
                    type="text"
                    defaultValue={user?.name}
                    className="w-full px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 mb-2">Email</label>
                  <input
                    type="email"
                    defaultValue={user?.email}
                    className="w-full px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 mb-2">Phone</label>
                  <input
                    type="tel"
                    defaultValue={user?.phone}
                    className="w-full px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 mb-2">Currency</label>
                  <select className="w-full px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold">
                    <option>{user?.currency}</option>
                    <option>EUR</option>
                    <option>GBP</option>
                  </select>
                </div>
              </div>
              <button className="bg-gold text-dark-bg font-bold px-6 py-3 rounded-lg hover:bg-gold-dark transition-colors">
                Save Changes
              </button>
            </div>
          )}

          {activeTab === 'kyc' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-dark-hover p-6 rounded-lg border border-gold/20">
                <h3 className="text-xl font-bold text-white mb-4">KYC Verification</h3>
                <p className="text-gray-400 mb-4">
                  Complete your KYC verification to unlock higher limits and faster withdrawals.
                </p>
                <div className={`p-4 rounded-lg mb-4 ${
                  user?.kycStatus === 'approved'
                    ? 'bg-green-500/10 border border-green-500/30 text-green-400'
                    : user?.kycStatus === 'rejected'
                    ? 'bg-red-500/10 border border-red-500/30 text-red-400'
                    : 'bg-yellow-500/10 border border-yellow-500/30 text-yellow-400'
                }`}>
                  Status: {user?.kycStatus.toUpperCase()}
                </div>
              </div>

              {user?.kycStatus !== 'approved' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-400 mb-2">Document Type</label>
                    <select className="w-full px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold">
                      <option>Passport</option>
                      <option>Driver's License</option>
                      <option>National ID</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-2">Upload Document</label>
                    <input
                      type="file"
                      className="w-full px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold"
                      accept="image/*,.pdf"
                    />
                  </div>
                  <button
                    onClick={handleKycUpload}
                    className="bg-gold text-dark-bg font-bold px-6 py-3 rounded-lg hover:bg-gold-dark transition-colors"
                  >
                    Submit for Verification
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h3 className="text-xl font-bold text-white mb-4">Change Password</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-400 mb-2">Current Password</label>
                    <input
                      type="password"
                      className="w-full px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-2">New Password</label>
                    <input
                      type="password"
                      className="w-full px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-2">Confirm New Password</label>
                    <input
                      type="password"
                      className="w-full px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold"
                    />
                  </div>
                  <button className="bg-gold text-dark-bg font-bold px-6 py-3 rounded-lg hover:bg-gold-dark transition-colors">
                    Update Password
                  </button>
                </div>
              </div>

              <div className="border-t border-gold/20 pt-6">
                <h3 className="text-xl font-bold text-white mb-4">Two-Factor Authentication</h3>
                <div className="bg-dark-hover p-4 rounded-lg mb-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">2FA Status</div>
                      <div className="text-sm text-gray-400">Add an extra layer of security</div>
                    </div>
                    <button className="px-4 py-2 bg-gold text-dark-bg font-semibold rounded-lg hover:bg-gold-dark transition-colors">
                      Enable
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'activity' && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h3 className="text-xl font-bold text-white mb-4">Recent Bets</h3>
                <div className="space-y-3">
                  {recentBets.map((bet) => (
                    <div
                      key={bet.id}
                      className="bg-dark-hover p-4 rounded-lg border border-gold/10"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold text-white">{bet.game}</span>
                            <span className={`text-xs px-2 py-1 rounded ${
                              bet.status === 'won'
                                ? 'bg-green-500/20 text-green-400'
                                : bet.status === 'lost'
                                ? 'bg-red-500/20 text-red-400'
                                : 'bg-yellow-500/20 text-yellow-400'
                            }`}>
                              {bet.status.toUpperCase()}
                            </span>
                          </div>
                          <div className="text-sm text-gray-400">
                            {bet.type} • Stake: ${bet.amount}
                            {bet.odds && ` • Odds: ${bet.odds}x`}
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {bet.timestamp.toLocaleString()}
                          </div>
                        </div>
                        {bet.result && (
                          <div className={`text-lg font-bold ${
                            bet.status === 'won' ? 'text-green-500' : 'text-red-500'
                          }`}>
                            {bet.status === 'won' ? '+' : '-'}${bet.result}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-dark-hover p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-gold mb-1">24</div>
                  <div className="text-sm text-gray-400">Total Bets</div>
                </div>
                <div className="bg-dark-hover p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-green-500 mb-1">67%</div>
                  <div className="text-sm text-gray-400">Win Rate</div>
                </div>
                <div className="bg-dark-hover p-4 rounded-lg text-center">
                  <div className="text-2xl font-bold text-gold mb-1">$1,234</div>
                  <div className="text-sm text-gray-400">Total Won</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="bg-gradient-to-r from-gold/10 to-gold-dark/10 rounded-xl p-6 border border-gold/30">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h3 className="text-xl font-bold text-white mb-2">Your Referral Code</h3>
            <p className="text-gray-400">Share and earn $50 for each friend</p>
          </div>
          <div className="flex items-center gap-3">
            <code className="bg-dark-card px-6 py-3 rounded-lg text-gold font-bold text-lg border border-gold">
              {user?.referralCode}
            </code>
            <button className="bg-gold text-dark-bg px-6 py-3 rounded-lg font-bold hover:bg-gold-dark transition-colors">
              Copy
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
