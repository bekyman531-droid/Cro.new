import { Bell, Gift, Trophy, Wallet, Info, AlertTriangle, CheckCircle, Star } from 'lucide-react'

const notifications = [
  {
    id: 1,
    type: 'promotion',
    title: 'Weekend Bonus Available',
    message: 'Get 50% extra on your next deposit this weekend only!',
    time: '2 hours ago',
    read: false,
    action: 'Claim Now',
    icon: Gift,
    color: 'from-gold-primary to-gold-secondary'
  },
  {
    id: 2,
    type: 'win',
    title: 'Congratulations!',
    message: 'You won $234.50 in Blackjack! Winnings added to your balance.',
    time: '5 hours ago',
    read: false,
    action: 'View Details',
    icon: Trophy,
    color: 'from-green-500 to-emerald-600'
  },
  {
    id: 3,
    type: 'account',
    title: 'Deposit Successful',
    message: 'Your deposit of $500 has been processed successfully.',
    time: '1 day ago',
    read: true,
    action: null,
    icon: Wallet,
    color: 'from-blue-500 to-cyan-600'
  },
  {
    id: 4,
    type: 'system',
    title: 'Maintenance Notice',
    message: 'Scheduled maintenance on January 20th from 2:00 AM to 4:00 AM EST.',
    time: '2 days ago',
    read: true,
    action: null,
    icon: Info,
    color: 'from-purple-500 to-pink-600'
  },
  {
    id: 5,
    type: 'achievement',
    title: 'New Achievement Unlocked!',
    message: 'You\'ve reached VIP Level 2! Enjoy exclusive benefits and higher limits.',
    time: '3 days ago',
    read: true,
    action: 'View Benefits',
    icon: Star,
    color: 'from-yellow-500 to-orange-600'
  },
  {
    id: 6,
    type: 'alert',
    title: 'Responsible Gaming Reminder',
    message: 'You\'ve been playing for 2 hours. Consider taking a break.',
    time: '4 days ago',
    read: true,
    action: null,
    icon: AlertTriangle,
    color: 'from-red-500 to-pink-600'
  }
]

const notificationSettings = [
  {
    category: 'Promotions',
    description: 'Special offers, bonuses, and promotions',
    email: true,
    push: true,
    sms: false
  },
  {
    category: 'Account Activity',
    description: 'Deposits, withdrawals, and balance updates',
    email: true,
    push: true,
    sms: true
  },
  {
    category: 'Game Updates',
    description: 'New games, features, and updates',
    email: false,
    push: true,
    sms: false
  },
  {
    category: 'Security Alerts',
    description: 'Login attempts and security notifications',
    email: true,
    push: true,
    sms: true
  },
  {
    category: 'Tournaments',
    description: 'Upcoming tournaments and competitions',
    email: true,
    push: false,
    sms: false
  }
]

export default function NotificationsPage() {
  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header with Premium Styling */}
      <section className="relative overflow-hidden rounded-2xl p-12 md:p-16 text-center space-y-4 bg-gradient-to-r from-yellow-600/20 via-dark-surface to-orange-600/20 border border-gold-primary/30">
        <div className="relative z-10 space-y-4">
          <h1 className="hero-title">
            Notifications
          </h1>
          <p className="text-xl text-dark-muted max-w-2xl mx-auto">
            Stay updated with your account activity, promotions, and game updates
          </p>
          {unreadCount > 0 && (
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-gold-primary/30 to-red-500/30 px-4 py-2 rounded-full border border-gold-primary/50">
              <Bell className="w-4 h-4 text-gold-primary animate-pulse" />
              <span className="text-gold-primary font-bold">
                {unreadCount} unread notification{unreadCount > 1 ? 's' : ''}
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Quick Actions */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <button className="card text-left hover:border-gold-primary/50 transition-all duration-300">
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <div>
              <div className="font-semibold text-dark-text">Mark All Read</div>
              <div className="text-sm text-dark-muted">Clear all notifications</div>
            </div>
          </div>
        </button>

        <button className="card text-left hover:border-gold-primary/50 transition-all duration-300">
          <div className="flex items-center space-x-3">
            <Bell className="w-5 h-5 text-gold-primary" />
            <div>
              <div className="font-semibold text-dark-text">Notification Settings</div>
              <div className="text-sm text-dark-muted">Manage preferences</div>
            </div>
          </div>
        </button>

        <button className="card text-left hover:border-gold-primary/50 transition-all duration-300">
          <div className="flex items-center space-x-3">
            <Gift className="w-5 h-5 text-purple-500" />
            <div>
              <div className="font-semibold text-dark-text">Active Promotions</div>
              <div className="text-sm text-dark-muted">View available offers</div>
            </div>
          </div>
        </button>
      </section>

      {/* Notifications List */}
      <section className="space-y-6">
        <h2 className="section-title text-2xl">All Notifications</h2>
        <div className="space-y-3">
          {notifications.map((notification) => {
            const Icon = notification.icon
            return (
              <div
                key={notification.id}
                className={`card-premium relative ${!notification.read ? 'border-l-4 border-gold-primary bg-gradient-to-r from-gold-primary/10 to-transparent' : ''} hover:scale-[1.02] transition-all duration-300 animate-slide-up`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${notification.color} flex items-center justify-center flex-shrink-0 shadow-lg hover:shadow-lg`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <div className="flex-1 space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-bold text-dark-text group-hover:text-gold-primary transition-colors">{notification.title}</h3>
                        <p className="text-dark-muted text-sm">{notification.message}</p>
                      </div>
                      {!notification.read && (
                        <div className="w-3 h-3 bg-gradient-to-r from-gold-primary to-red-500 rounded-full animate-pulse shadow-lg shadow-gold-primary"></div>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-dark-muted font-medium">{notification.time}</span>
                      {notification.action && (
                        <button className="btn-vibrant py-2 px-4 text-xs">
                          {notification.action}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Notification Settings */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-dark-text">Notification Preferences</h2>
        <div className="card">
          <div className="space-y-6">
            {notificationSettings.map((setting, index) => (
              <div key={setting.category} className="space-y-3">
                <div>
                  <h3 className="font-semibold text-dark-text">{setting.category}</h3>
                  <p className="text-sm text-dark-muted">{setting.description}</p>
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={setting.email}
                      className="w-4 h-4 text-gold-primary bg-dark-surface border-dark-border rounded focus:ring-gold-primary"
                      readOnly
                    />
                    <span className="text-sm text-dark-text">Email</span>
                  </label>
                  
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={setting.push}
                      className="w-4 h-4 text-gold-primary bg-dark-surface border-dark-border rounded focus:ring-gold-primary"
                      readOnly
                    />
                    <span className="text-sm text-dark-text">Push</span>
                  </label>
                  
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={setting.sms}
                      className="w-4 h-4 text-gold-primary bg-dark-surface border-dark-border rounded focus:ring-gold-primary"
                      readOnly
                    />
                    <span className="text-sm text-dark-text">SMS</span>
                  </label>
                </div>

                {index < notificationSettings.length - 1 && (
                  <div className="border-t border-dark-border pt-6"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card-premium text-center hover:shadow-glow-gold">
          <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-primary to-yellow-400">{unreadCount}</div>
          <div className="text-sm text-neon-blue font-semibold mt-2">Unread</div>
        </div>
        <div className="card-premium text-center hover:shadow-neon-green">
          <div className="text-3xl font-bold text-neon-green">12</div>
          <div className="text-sm text-dark-muted font-semibold mt-2">This Week</div>
        </div>
        <div className="card-premium text-center hover:shadow-neon-blue">
          <div className="text-3xl font-bold text-neon-cyan">3</div>
          <div className="text-sm text-dark-muted font-semibold mt-2">Active Bonuses</div>
        </div>
        <div className="card-premium text-center hover:shadow-neon-purple">
          <div className="text-3xl font-bold text-neon-purple">98%</div>
          <div className="text-sm text-dark-muted font-semibold mt-2">Read Rate</div>
        </div>
      </section>
    </div>
  )
}