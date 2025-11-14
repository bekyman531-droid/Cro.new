import { useState } from 'react';
import { User } from '../types';

const Admin = () => {
  const [activeTab, setActiveTab] = useState<'users' | 'kyc' | 'analytics' | 'settings'>('users');

  const users: User[] = [
    {
      id: '1',
      email: 'user1@example.com',
      name: 'John Doe',
      balance: 1500,
      currency: 'USD',
      kycStatus: 'approved',
      referralCode: 'JOHN123',
      role: 'user',
    },
    {
      id: '2',
      email: 'user2@example.com',
      name: 'Jane Smith',
      balance: 2500,
      currency: 'USD',
      kycStatus: 'pending',
      referralCode: 'JANE456',
      role: 'user',
    },
    {
      id: '3',
      email: 'user3@example.com',
      name: 'Bob Johnson',
      balance: 500,
      currency: 'USD',
      kycStatus: 'rejected',
      referralCode: 'BOB789',
      role: 'user',
    },
  ];

  const kycRequests = [
    {
      id: '1',
      userId: '2',
      userName: 'Jane Smith',
      documentType: 'Passport',
      status: 'pending',
      submittedAt: new Date(Date.now() - 86400000),
    },
    {
      id: '2',
      userId: '4',
      userName: 'Alice Brown',
      documentType: 'Driver License',
      status: 'pending',
      submittedAt: new Date(Date.now() - 43200000),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-dark-card rounded-xl p-6 border border-gold/20">
        <h1 className="text-3xl font-bold text-white mb-2">🛡️ Admin Dashboard</h1>
        <p className="text-gray-400">Manage platform operations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-dark-card p-6 rounded-xl border border-gold/20">
          <div className="flex justify-between items-start mb-2">
            <span className="text-gray-400">Total Users</span>
            <span className="text-2xl">👥</span>
          </div>
          <div className="text-3xl font-bold text-gold">1,234</div>
          <div className="text-sm text-green-500 mt-2">↑ 12% this month</div>
        </div>

        <div className="bg-dark-card p-6 rounded-xl border border-gold/20">
          <div className="flex justify-between items-start mb-2">
            <span className="text-gray-400">Total Bets</span>
            <span className="text-2xl">🎲</span>
          </div>
          <div className="text-3xl font-bold text-gold">45,678</div>
          <div className="text-sm text-green-500 mt-2">↑ 8% this week</div>
        </div>

        <div className="bg-dark-card p-6 rounded-xl border border-gold/20">
          <div className="flex justify-between items-start mb-2">
            <span className="text-gray-400">Revenue</span>
            <span className="text-2xl">💰</span>
          </div>
          <div className="text-3xl font-bold text-gold">$123,456</div>
          <div className="text-sm text-green-500 mt-2">↑ 15% this month</div>
        </div>

        <div className="bg-dark-card p-6 rounded-xl border border-gold/20">
          <div className="flex justify-between items-start mb-2">
            <span className="text-gray-400">Pending KYC</span>
            <span className="text-2xl">🔐</span>
          </div>
          <div className="text-3xl font-bold text-yellow-500">{kycRequests.length}</div>
          <div className="text-sm text-gray-400 mt-2">Requires attention</div>
        </div>
      </div>

      <div className="bg-dark-card rounded-xl border border-gold/20 overflow-hidden">
        <div className="flex border-b border-gold/20 overflow-x-auto">
          <button
            onClick={() => setActiveTab('users')}
            className={`px-6 py-4 font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'users'
                ? 'bg-gold text-dark-bg'
                : 'text-gray-400 hover:text-white hover:bg-dark-hover'
            }`}
          >
            👥 Users
          </button>
          <button
            onClick={() => setActiveTab('kyc')}
            className={`px-6 py-4 font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'kyc'
                ? 'bg-gold text-dark-bg'
                : 'text-gray-400 hover:text-white hover:bg-dark-hover'
            }`}
          >
            🔐 KYC Approvals
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-6 py-4 font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'analytics'
                ? 'bg-gold text-dark-bg'
                : 'text-gray-400 hover:text-white hover:bg-dark-hover'
            }`}
          >
            📊 Analytics
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-6 py-4 font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'settings'
                ? 'bg-gold text-dark-bg'
                : 'text-gray-400 hover:text-white hover:bg-dark-hover'
            }`}
          >
            ⚙️ Settings
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'users' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <input
                  type="text"
                  placeholder="Search users..."
                  className="flex-1 px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold"
                />
                <select className="px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold">
                  <option>All Status</option>
                  <option>KYC Approved</option>
                  <option>KYC Pending</option>
                  <option>KYC Rejected</option>
                </select>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-dark-hover">
                    <tr>
                      <th className="px-4 py-3 text-left text-gray-400 font-semibold">User</th>
                      <th className="px-4 py-3 text-left text-gray-400 font-semibold">Email</th>
                      <th className="px-4 py-3 text-left text-gray-400 font-semibold">Balance</th>
                      <th className="px-4 py-3 text-left text-gray-400 font-semibold">KYC Status</th>
                      <th className="px-4 py-3 text-left text-gray-400 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-t border-gold/10 hover:bg-dark-hover/50">
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-dark-bg font-bold">
                              {user.name[0]}
                            </div>
                            <span className="text-white font-semibold">{user.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-gray-400">{user.email}</td>
                        <td className="px-4 py-4 text-gold font-semibold">
                          ${user.balance.toFixed(2)}
                        </td>
                        <td className="px-4 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            user.kycStatus === 'approved'
                              ? 'bg-green-500/20 text-green-400'
                              : user.kycStatus === 'rejected'
                              ? 'bg-red-500/20 text-red-400'
                              : 'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {user.kycStatus.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex gap-2">
                            <button className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded hover:bg-blue-500/30 transition-colors">
                              View
                            </button>
                            <button className="px-3 py-1 bg-red-500/20 text-red-400 rounded hover:bg-red-500/30 transition-colors">
                              Ban
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'kyc' && (
            <div className="space-y-4 animate-fadeIn">
              {kycRequests.map((request) => (
                <div
                  key={request.id}
                  className="bg-dark-hover p-6 rounded-lg border border-gold/20"
                >
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-2">
                        {request.userName}
                      </h3>
                      <div className="space-y-1 text-sm text-gray-400">
                        <div>Document: {request.documentType}</div>
                        <div>Submitted: {request.submittedAt.toLocaleString()}</div>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button className="px-6 py-2 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-colors">
                        Approve
                      </button>
                      <button className="px-6 py-2 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition-colors">
                        Reject
                      </button>
                      <button className="px-6 py-2 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors">
                        View Doc
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {kycRequests.length === 0 && (
                <div className="text-center py-12 text-gray-400">
                  <div className="text-4xl mb-3">✅</div>
                  <p>No pending KYC requests</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-dark-hover p-6 rounded-lg border border-gold/20">
                  <h3 className="text-lg font-bold text-white mb-4">Revenue Chart</h3>
                  <div className="h-48 flex items-end justify-around gap-2">
                    {[65, 80, 75, 90, 85, 95, 100].map((height, i) => (
                      <div key={i} className="flex-1 bg-gold rounded-t" style={{ height: `${height}%` }}></div>
                    ))}
                  </div>
                  <div className="flex justify-between mt-4 text-xs text-gray-400">
                    <span>Mon</span>
                    <span>Tue</span>
                    <span>Wed</span>
                    <span>Thu</span>
                    <span>Fri</span>
                    <span>Sat</span>
                    <span>Sun</span>
                  </div>
                </div>

                <div className="bg-dark-hover p-6 rounded-lg border border-gold/20">
                  <h3 className="text-lg font-bold text-white mb-4">User Growth</h3>
                  <div className="h-48 flex items-end justify-around gap-2">
                    {[50, 60, 70, 65, 75, 85, 95].map((height, i) => (
                      <div key={i} className="flex-1 bg-green-500 rounded-t" style={{ height: `${height}%` }}></div>
                    ))}
                  </div>
                  <div className="flex justify-between mt-4 text-xs text-gray-400">
                    <span>Mon</span>
                    <span>Tue</span>
                    <span>Wed</span>
                    <span>Thu</span>
                    <span>Fri</span>
                    <span>Sat</span>
                    <span>Sun</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-dark-hover p-6 rounded-lg border border-gold/20">
                  <h4 className="text-gray-400 mb-2">Top Game</h4>
                  <div className="text-2xl font-bold text-white">Sports Betting</div>
                  <div className="text-sm text-green-500 mt-2">45% of total bets</div>
                </div>

                <div className="bg-dark-hover p-6 rounded-lg border border-gold/20">
                  <h4 className="text-gray-400 mb-2">Avg Bet Size</h4>
                  <div className="text-2xl font-bold text-white">$25.50</div>
                  <div className="text-sm text-green-500 mt-2">↑ 5% from last week</div>
                </div>

                <div className="bg-dark-hover p-6 rounded-lg border border-gold/20">
                  <h4 className="text-gray-400 mb-2">Active Users</h4>
                  <div className="text-2xl font-bold text-white">456</div>
                  <div className="text-sm text-gray-400 mt-2">Currently online</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="bg-dark-hover p-6 rounded-lg border border-gold/20">
                <h3 className="text-lg font-bold text-white mb-4">Platform Settings</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Maintenance Mode</div>
                      <div className="text-sm text-gray-400">Disable user access for maintenance</div>
                    </div>
                    <button className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors">
                      Disabled
                    </button>
                  </div>

                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">New Registrations</div>
                      <div className="text-sm text-gray-400">Allow new user sign ups</div>
                    </div>
                    <button className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-colors">
                      Enabled
                    </button>
                  </div>

                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">Email Notifications</div>
                      <div className="text-sm text-gray-400">Send automated emails to users</div>
                    </div>
                    <button className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-colors">
                      Enabled
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-dark-hover p-6 rounded-lg border border-gold/20">
                <h3 className="text-lg font-bold text-white mb-4">Limits & Restrictions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-400 mb-2">Min Deposit</label>
                    <input
                      type="number"
                      defaultValue="10"
                      className="w-full px-4 py-3 bg-dark-card border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-2">Max Deposit</label>
                    <input
                      type="number"
                      defaultValue="10000"
                      className="w-full px-4 py-3 bg-dark-card border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-2">Min Withdrawal</label>
                    <input
                      type="number"
                      defaultValue="20"
                      className="w-full px-4 py-3 bg-dark-card border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-2">Max Withdrawal</label>
                    <input
                      type="number"
                      defaultValue="5000"
                      className="w-full px-4 py-3 bg-dark-card border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>
                <button className="mt-4 bg-gold text-dark-bg font-bold px-6 py-3 rounded-lg hover:bg-gold-dark transition-colors">
                  Save Settings
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;
