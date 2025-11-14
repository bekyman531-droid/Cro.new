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
      {/* Header */}
      <section className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-primary to-gold-secondary">
          My Wallet
        </h1>
        <p className="text-xl text-dark-muted max-w-2xl mx-auto">
          Manage your funds, view transactions, and make deposits or withdrawals
        </p>
      </section>

      {/* Balance Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-gradient-to-br from-dark-surface to-dark-card border-l-4 border-gold-primary">
          <div className="flex items-center justify-between mb-2">
            <span className="text-dark-muted">Total Balance</span>
            <Wallet className="w-5 h-5 text-gold-primary" />
          </div>
          <div className="text-3xl font-bold text-gold-primary">
            ${balance.total.toFixed(2)}
          </div>
          <div className="text-sm text-dark-muted mt-1">{balance.currency}</div>
        </div>

        <div className="card bg-gradient-to-br from-dark-surface to-dark-card border-l-4 border-green-500">
          <div className="flex items-center justify-between mb-2">
            <span className="text-dark-muted">Available</span>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <div className="text-3xl font-bold text-green-500">
            ${balance.available.toFixed(2)}
          </div>
          <div className="text-sm text-dark-muted mt-1">Ready to play</div>
        </div>

        <div className="card bg-gradient-to-br from-dark-surface to-dark-card border-l-4 border-purple-500">
          <div className="flex items-center justify-between mb-2">
            <span className="text-dark-muted">Bonus Balance</span>
            <Gift className="w-5 h-5 text-purple-500" />
          </div>
          <div className="text-3xl font-bold text-purple-500">
            ${balance.bonus.toFixed(2)}
          </div>
          <div className="text-sm text-dark-muted mt-1">With wagering</div>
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
        <h2 className="text-2xl font-bold text-dark-text">Recent Transactions</h2>
        <div className="card">
          <div className="space-y-4">
            {transactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-4 bg-dark-card rounded-lg hover:bg-dark-surface transition-colors">
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    transaction.type === 'deposit' ? 'bg-green-500/20' :
                    transaction.type === 'withdrawal' ? 'bg-red-500/20' :
                    transaction.type === 'win' ? 'bg-gold-primary/20' :
                    transaction.type === 'bonus' ? 'bg-purple-500/20' :
                    'bg-gray-500/20'
                  }`}>
                    {transaction.type === 'deposit' && <ArrowUpRight className="w-5 h-5 text-green-500" />}
                    {transaction.type === 'withdrawal' && <ArrowDownRight className="w-5 h-5 text-red-500" />}
                    {transaction.type === 'win' && <TrendingUp className="w-5 h-5 text-gold-primary" />}
                    {transaction.type === 'bonus' && <Gift className="w-5 h-5 text-purple-500" />}
                    {transaction.type === 'bet' && <TrendingDown className="w-5 h-5 text-gray-500" />}
                  </div>
                  <div>
                    <div className="font-semibold text-dark-text capitalize">{transaction.type}</div>
                    <div className="text-sm text-dark-muted">{transaction.method}</div>
                    <div className="text-xs text-dark-muted">{transaction.date}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`font-bold ${
                    transaction.amount > 0 ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                  </div>
                  <div className={`text-xs px-2 py-1 rounded-full inline-block ${
                    transaction.status === 'completed' ? 'bg-green-500/20 text-green-500' :
                    transaction.status === 'pending' ? 'bg-yellow-500/20 text-yellow-500' :
                    'bg-red-500/20 text-red-500'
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