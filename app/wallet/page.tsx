import { Wallet, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, CreditCard, Smartphone, Gift } from 'lucide-react'

const balance = {
  total: 5234.56,
  available: 4500.00,
  bonus: 734.56,
  currency: 'USD'
}

const transactions = [
  {
    id: 1,
    type: 'deposit',
    amount: 500.00,
    method: 'Credit Card',
    status: 'completed',
    date: '2024-01-15 14:30',
    reference: 'DEP-001234'
  },
  {
    id: 2,
    type: 'withdrawal',
    amount: 200.00,
    method: 'Bank Transfer',
    status: 'pending',
    date: '2024-01-15 12:15',
    reference: 'WTH-001235'
  },
  {
    id: 3,
    type: 'win',
    amount: 1250.00,
    method: 'Blackjack',
    status: 'completed',
    date: '2024-01-15 10:45',
    reference: 'WIN-001236'
  },
  {
    id: 4,
    type: 'bet',
    amount: -50.00,
    method: 'Sports Bet',
    status: 'completed',
    date: '2024-01-15 09:30',
    reference: 'BET-001237'
  },
  {
    id: 5,
    type: 'bonus',
    amount: 100.00,
    method: 'Welcome Bonus',
    status: 'completed',
    date: '2024-01-14 18:00',
    reference: 'BNS-001238'
  }
]

const paymentMethods = [
  {
    id: 1,
    name: 'Credit Card',
    icon: CreditCard,
    fee: '2.5%',
    minAmount: 10,
    maxAmount: 5000,
    processingTime: 'Instant'
  },
  {
    id: 2,
    name: 'Bank Transfer',
    icon: ArrowUpRight,
    fee: '0%',
    minAmount: 50,
    maxAmount: 10000,
    processingTime: '1-3 business days'
  },
  {
    id: 3,
    name: 'Crypto',
    icon: TrendingUp,
    fee: '1%',
    minAmount: 20,
    maxAmount: 50000,
    processingTime: 'Instant'
  },
  {
    id: 4,
    name: 'E-Wallet',
    icon: Smartphone,
    fee: '1.5%',
    minAmount: 5,
    maxAmount: 2000,
    processingTime: 'Instant'
  }
]

export default function WalletPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header with Premium Styling */}
      <section className="relative overflow-hidden rounded-2xl p-12 md:p-16 text-center space-y-4 bg-gradient-to-r from-blue-600/20 via-dark-surface to-cyan-600/20 border border-neon-cyan/30">
        <div className="relative z-10 space-y-4">
          <h1 className="hero-title">
            My Wallet
          </h1>
          <p className="text-xl text-dark-muted max-w-2xl mx-auto">
            Manage your funds, view transactions, and make deposits or withdrawals
          </p>
        </div>
      </section>

      {/* Balance Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card-premium border-l-4 border-gold-primary hover:shadow-glow-gold">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-dark-muted font-semibold">Total Balance</span>
            <div className="w-10 h-10 bg-gold-primary/20 rounded-lg flex items-center justify-center">
              <Wallet className="w-5 h-5 text-gold-primary" />
            </div>
          </div>
          <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-primary to-yellow-400">
            ${balance.total.toFixed(2)}
          </div>
          <div className="text-sm text-neon-blue mt-2">{balance.currency}</div>
        </div>

        <div className="card-premium border-l-4 border-neon-green hover:shadow-neon-green">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-dark-muted font-semibold">Available</span>
            <div className="w-10 h-10 bg-neon-green/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-neon-green" />
            </div>
          </div>
          <div className="text-4xl font-bold text-neon-green">
            ${balance.available.toFixed(2)}
          </div>
          <div className="text-sm text-neon-cyan mt-2">Ready to play</div>
        </div>

        <div className="card-premium border-l-4 border-neon-purple hover:shadow-neon-purple">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-dark-muted font-semibold">Bonus Balance</span>
            <div className="w-10 h-10 bg-neon-purple/20 rounded-lg flex items-center justify-center">
              <Gift className="w-5 h-5 text-neon-purple" />
            </div>
          </div>
          <div className="text-4xl font-bold text-neon-purple">
            ${balance.bonus.toFixed(2)}
          </div>
          <div className="text-sm text-pink-400 mt-2">With wagering</div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card space-y-4">
          <h2 className="text-xl font-bold text-dark-text">Quick Deposit</h2>
          <div className="grid grid-cols-2 gap-3">
            <button className="btn-primary">
              <ArrowUpRight className="w-4 h-4 inline mr-2" />
              Deposit
            </button>
            <button className="btn-secondary">
              <ArrowDownRight className="w-4 h-4 inline mr-2" />
              Withdraw
            </button>
          </div>
          <div className="text-sm text-dark-muted text-center">
            Instant deposits • Fast withdrawals
          </div>
        </div>

        <div className="card space-y-4">
          <h2 className="text-xl font-bold text-dark-text">Payment Methods</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center space-x-2 p-2 bg-dark-card rounded-lg">
              <CreditCard className="w-4 h-4 text-gold-primary" />
              <span className="text-sm">Card</span>
            </div>
            <div className="flex items-center space-x-2 p-2 bg-dark-card rounded-lg">
              <Smartphone className="w-4 h-4 text-gold-primary" />
              <span className="text-sm">E-Wallet</span>
            </div>
          </div>
          <div className="text-sm text-dark-muted text-center">
            Multiple payment options available
          </div>
        </div>
      </section>

      {/* Payment Methods Details */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-dark-text">Deposit Methods</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {paymentMethods.map((method) => {
            const Icon = method.icon
            return (
              <div key={method.id} className="card hover:border-gold-primary/50 transition-all duration-300 animate-slide-up">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gold-primary/20 rounded-lg flex items-center justify-center">
                      <Icon className="w-6 h-6 text-gold-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-dark-text">{method.name}</h3>
                      <p className="text-sm text-dark-muted">{method.processingTime}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-dark-muted">Fee</span>
                      <div className="font-semibold text-dark-text">{method.fee}</div>
                    </div>
                    <div>
                      <span className="text-dark-muted">Min Amount</span>
                      <div className="font-semibold text-dark-text">${method.minAmount}</div>
                    </div>
                    <div>
                      <span className="text-dark-muted">Max Amount</span>
                      <div className="font-semibold text-dark-text">${method.maxAmount}</div>
                    </div>
                    <div>
                      <span className="text-dark-muted">Processing</span>
                      <div className="font-semibold text-green-500">{method.processingTime}</div>
                    </div>
                  </div>

                  <button className="w-full btn-secondary">
                    Use {method.name}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Recent Transactions */}
      <section className="space-y-6">
        <h2 className="section-title text-2xl">Recent Transactions</h2>
        <div className="card-premium">
          <div className="space-y-3">
            {transactions.map((transaction) => (
              <div key={transaction.id} className={`flex items-center justify-between p-4 rounded-lg transition-all duration-300 border ${
                transaction.type === 'deposit' ? 'bg-gradient-to-r from-neon-green/10 to-transparent border-neon-green/30 hover:border-neon-green/60' :
                transaction.type === 'withdrawal' ? 'bg-gradient-to-r from-red-500/10 to-transparent border-red-500/30 hover:border-red-500/60' :
                transaction.type === 'win' ? 'bg-gradient-to-r from-gold-primary/10 to-transparent border-gold-primary/30 hover:border-gold-primary/60' :
                transaction.type === 'bonus' ? 'bg-gradient-to-r from-neon-purple/10 to-transparent border-neon-purple/30 hover:border-neon-purple/60' :
                'bg-gradient-to-r from-gray-500/10 to-transparent border-gray-500/30 hover:border-gray-500/60'
              }`}>
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                    transaction.type === 'deposit' ? 'bg-neon-green/20 text-neon-green' :
                    transaction.type === 'withdrawal' ? 'bg-red-500/20 text-red-400' :
                    transaction.type === 'win' ? 'bg-gold-primary/20 text-gold-primary' :
                    transaction.type === 'bonus' ? 'bg-neon-purple/20 text-neon-purple' :
                    'bg-gray-500/20 text-gray-400'
                  }`}>
                    {transaction.type === 'deposit' && '⬆️'}
                    {transaction.type === 'withdrawal' && '⬇️'}
                    {transaction.type === 'win' && '⭐'}
                    {transaction.type === 'bonus' && '🎁'}
                    {transaction.type === 'bet' && '🎯'}
                  </div>
                  <div>
                    <div className="font-semibold text-dark-text capitalize">{transaction.type}</div>
                    <div className="text-sm text-neon-blue">{transaction.method}</div>
                    <div className="text-xs text-dark-muted">{transaction.date}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`font-bold text-lg ${
                    transaction.amount > 0 ? 'text-neon-green' : 'text-red-400'
                  }`}>
                    {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                  </div>
                  <div className={`text-xs px-2 py-1 rounded-full inline-block font-semibold mt-1 ${
                    transaction.status === 'completed' ? 'bg-neon-green/20 text-neon-green' :
                    transaction.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {transaction.status}
                  </div>
                  <div className="text-xs text-dark-muted mt-1">{transaction.reference}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}