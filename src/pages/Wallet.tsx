import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Transaction } from '../types';

const Wallet = () => {
  const { user, updateBalance } = useAuth();
  const [activeTab, setActiveTab] = useState<'deposit' | 'withdraw' | 'history'>('deposit');
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('card');

  const transactions: Transaction[] = [
    {
      id: '1',
      userId: user?.id || '',
      type: 'deposit',
      amount: 500,
      status: 'completed',
      method: 'Credit Card',
      timestamp: new Date(Date.now() - 86400000),
    },
    {
      id: '2',
      userId: user?.id || '',
      type: 'withdrawal',
      amount: 200,
      status: 'pending',
      method: 'Bank Transfer',
      timestamp: new Date(Date.now() - 43200000),
    },
    {
      id: '3',
      userId: user?.id || '',
      type: 'deposit',
      amount: 100,
      status: 'completed',
      method: 'Crypto',
      timestamp: new Date(Date.now() - 21600000),
    },
  ];

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: '💳', fee: '0%' },
    { id: 'bank', name: 'Bank Transfer', icon: '🏦', fee: '0%' },
    { id: 'crypto', name: 'Cryptocurrency', icon: '₿', fee: '0%' },
    { id: 'ewallet', name: 'E-Wallet', icon: '💰', fee: '0%' },
  ];

  const handleDeposit = () => {
    const depositAmount = parseFloat(amount);
    if (depositAmount > 0) {
      updateBalance(depositAmount);
      alert(`Successfully deposited $${depositAmount}!`);
      setAmount('');
    }
  };

  const handleWithdraw = () => {
    const withdrawAmount = parseFloat(amount);
    if (withdrawAmount > 0 && withdrawAmount <= (user?.balance || 0)) {
      updateBalance(-withdrawAmount);
      alert(`Withdrawal request for $${withdrawAmount} submitted!`);
      setAmount('');
    } else {
      alert('Invalid amount or insufficient balance!');
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-dark-card rounded-xl p-6 border border-gold/20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">💰 Wallet</h1>
            <p className="text-gray-400">Manage your funds</p>
          </div>
          <div className="bg-gradient-to-r from-gold/20 to-gold-dark/20 px-8 py-4 rounded-lg border border-gold">
            <div className="text-sm text-gray-300 mb-1">Available Balance</div>
            <div className="text-4xl font-bold text-gold">${user?.balance.toFixed(2)}</div>
          </div>
        </div>
      </div>

      <div className="bg-dark-card rounded-xl border border-gold/20 overflow-hidden">
        <div className="flex border-b border-gold/20">
          <button
            onClick={() => setActiveTab('deposit')}
            className={`flex-1 px-6 py-4 font-semibold transition-colors ${
              activeTab === 'deposit'
                ? 'bg-gold text-dark-bg'
                : 'text-gray-400 hover:text-white hover:bg-dark-hover'
            }`}
          >
            💵 Deposit
          </button>
          <button
            onClick={() => setActiveTab('withdraw')}
            className={`flex-1 px-6 py-4 font-semibold transition-colors ${
              activeTab === 'withdraw'
                ? 'bg-gold text-dark-bg'
                : 'text-gray-400 hover:text-white hover:bg-dark-hover'
            }`}
          >
            💸 Withdraw
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex-1 px-6 py-4 font-semibold transition-colors ${
              activeTab === 'history'
                ? 'bg-gold text-dark-bg'
                : 'text-gray-400 hover:text-white hover:bg-dark-hover'
            }`}
          >
            📜 History
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'deposit' && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <label className="block text-white font-semibold mb-3">
                  Select Payment Method
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {paymentMethods.map((pm) => (
                    <button
                      key={pm.id}
                      onClick={() => setMethod(pm.id)}
                      className={`p-4 rounded-lg border transition-all ${
                        method === pm.id
                          ? 'bg-gold/20 border-gold'
                          : 'bg-dark-hover border-gold/20 hover:border-gold/50'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-3xl">{pm.icon}</span>
                        <div className="text-left flex-1">
                          <div className="font-semibold text-white">{pm.name}</div>
                          <div className="text-sm text-gray-400">Fee: {pm.fee}</div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-white font-semibold mb-3">
                  Deposit Amount
                </label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="w-full px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold"
                  min="10"
                />
                <div className="flex gap-2 mt-3">
                  {[50, 100, 500, 1000].map((preset) => (
                    <button
                      key={preset}
                      onClick={() => setAmount(preset.toString())}
                      className="flex-1 px-4 py-2 bg-dark-hover border border-gold/20 rounded-lg text-gold hover:bg-gold hover:text-dark-bg transition-colors"
                    >
                      ${preset}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-dark-hover p-4 rounded-lg">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Amount:</span>
                  <span className="text-white">${amount || '0.00'}</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Fee:</span>
                  <span className="text-white">$0.00</span>
                </div>
                <div className="border-t border-gold/20 pt-2 flex justify-between">
                  <span className="text-gold font-semibold">Total:</span>
                  <span className="text-gold font-bold text-lg">${amount || '0.00'}</span>
                </div>
              </div>

              <button
                onClick={handleDeposit}
                disabled={!amount || parseFloat(amount) < 10}
                className="w-full bg-gold text-dark-bg font-bold py-3 rounded-lg hover:bg-gold-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Deposit Now
              </button>

              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 text-sm text-blue-300">
                ℹ️ Minimum deposit: $10. Deposits are instant and secure.
              </div>
            </div>
          )}

          {activeTab === 'withdraw' && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <label className="block text-white font-semibold mb-3">
                  Select Withdrawal Method
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {paymentMethods.map((pm) => (
                    <button
                      key={pm.id}
                      onClick={() => setMethod(pm.id)}
                      className={`p-4 rounded-lg border transition-all ${
                        method === pm.id
                          ? 'bg-gold/20 border-gold'
                          : 'bg-dark-hover border-gold/20 hover:border-gold/50'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-3xl">{pm.icon}</span>
                        <div className="text-left flex-1">
                          <div className="font-semibold text-white">{pm.name}</div>
                          <div className="text-sm text-gray-400">Fee: {pm.fee}</div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-white font-semibold mb-3">
                  Withdrawal Amount
                </label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="w-full px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold"
                  min="20"
                  max={user?.balance}
                />
                <div className="text-sm text-gray-400 mt-2">
                  Available: ${user?.balance.toFixed(2)}
                </div>
              </div>

              <div className="bg-dark-hover p-4 rounded-lg">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Amount:</span>
                  <span className="text-white">${amount || '0.00'}</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Fee:</span>
                  <span className="text-white">$0.00</span>
                </div>
                <div className="border-t border-gold/20 pt-2 flex justify-between">
                  <span className="text-gold font-semibold">You'll Receive:</span>
                  <span className="text-gold font-bold text-lg">${amount || '0.00'}</span>
                </div>
              </div>

              <button
                onClick={handleWithdraw}
                disabled={!amount || parseFloat(amount) < 20 || parseFloat(amount) > (user?.balance || 0)}
                className="w-full bg-gold text-dark-bg font-bold py-3 rounded-lg hover:bg-gold-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Withdraw Now
              </button>

              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 text-sm text-yellow-300">
                ⚠️ Minimum withdrawal: $20. Processing time: 24-48 hours.
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-white">Transaction History</h3>
                <select className="px-4 py-2 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold">
                  <option>All Transactions</option>
                  <option>Deposits</option>
                  <option>Withdrawals</option>
                </select>
              </div>

              {transactions.length > 0 ? (
                <div className="space-y-3">
                  {transactions.map((tx) => (
                    <div
                      key={tx.id}
                      className="bg-dark-hover p-4 rounded-lg border border-gold/10 hover:border-gold/30 transition-colors"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`font-semibold ${
                              tx.type === 'deposit' ? 'text-green-500' : 'text-orange-500'
                            }`}>
                              {tx.type === 'deposit' ? '↓' : '↑'} {tx.type.toUpperCase()}
                            </span>
                            <span className={`text-xs px-2 py-1 rounded ${
                              tx.status === 'completed'
                                ? 'bg-green-500/20 text-green-400'
                                : tx.status === 'pending'
                                ? 'bg-yellow-500/20 text-yellow-400'
                                : 'bg-red-500/20 text-red-400'
                            }`}>
                              {tx.status}
                            </span>
                          </div>
                          <div className="text-sm text-gray-400">{tx.method}</div>
                          <div className="text-xs text-gray-500 mt-1">
                            {tx.timestamp.toLocaleString()}
                          </div>
                        </div>
                        <div className={`text-xl font-bold ${
                          tx.type === 'deposit' ? 'text-green-500' : 'text-orange-500'
                        }`}>
                          {tx.type === 'deposit' ? '+' : '-'}${tx.amount.toFixed(2)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-gray-400">
                  <div className="text-4xl mb-3">📭</div>
                  <p>No transactions yet</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-dark-card p-6 rounded-xl border border-gold/20 text-center">
          <div className="text-3xl font-bold text-green-500 mb-2">
            $1,234
          </div>
          <div className="text-gray-400">Total Deposited</div>
        </div>
        <div className="bg-dark-card p-6 rounded-xl border border-gold/20 text-center">
          <div className="text-3xl font-bold text-orange-500 mb-2">
            $567
          </div>
          <div className="text-gray-400">Total Withdrawn</div>
        </div>
        <div className="bg-dark-card p-6 rounded-xl border border-gold/20 text-center">
          <div className="text-3xl font-bold text-gold mb-2">
            {user?.balance.toFixed(2)}
          </div>
          <div className="text-gray-400">Current Balance</div>
        </div>
      </div>
    </div>
  );
};

export default Wallet;
