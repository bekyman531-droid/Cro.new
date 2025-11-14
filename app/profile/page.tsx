import { User, Mail, Phone, Calendar, Shield, Award, Settings, Camera, Edit2, Check, X, Star, TrendingUp } from 'lucide-react'

const profile = {
  name: 'John Anderson',
  username: 'johnplayer',
  email: 'john.anderson@email.com',
  phone: '+1 (555) 123-4567',
  joinDate: 'January 15, 2023',
  vipLevel: 'VIP Gold',
  avatar: null,
  verificationStatus: 'verified',
  currency: 'USD',
  timezone: 'EST (UTC-5)'
}

const stats = [
  { label: 'Total Wagered', value: '$45,678', change: '+12%', trend: 'up' },
  { label: 'Net Profit', value: '$8,234', change: '+8%', trend: 'up' },
  { label: 'Games Played', value: '1,234', change: '+15%', trend: 'up' },
  { label: 'Win Rate', value: '67.5%', change: '+2%', trend: 'up' }
]

const achievements = [
  { id: 1, name: 'First Win', description: 'Won your first game', icon: '🏆', unlocked: true, date: 'Jan 15, 2023' },
  { id: 2, name: 'Lucky Streak', description: 'Won 5 games in a row', icon: '🍀', unlocked: true, date: 'Feb 20, 2023' },
  { id: 3, name: 'High Roller', description: 'Wagered over $10,000', icon: '💰', unlocked: true, date: 'Mar 10, 2023' },
  { id: 4, name: 'Blackjack Master', description: 'Won 100 blackjack hands', icon: '♠️', unlocked: false, progress: '78/100' },
  { id: 5, name: 'Sports Expert', description: 'Won 50 sports bets', icon: '⚽', unlocked: false, progress: '32/50' },
  { id: 6, name: 'Slot Champion', description: 'Hit 1000x multiplier', icon: '🎰', unlocked: false, progress: '0/1' }
]

const preferences = [
  { category: 'Notifications', items: ['Email notifications', 'Push notifications', 'SMS alerts'] },
  { category: 'Privacy', items: ['Profile visibility', 'Game history sharing', 'Friend requests'] },
  { category: 'Gaming', items: ['Auto-bet limits', 'Session reminders', 'Self-exclusion options'] },
  { category: 'Display', items: ['Theme', 'Language', 'Currency display'] }
]

export default function ProfilePage() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header with Premium Styling */}
      <section className="relative overflow-hidden rounded-2xl p-12 md:p-16 text-center space-y-4 bg-gradient-to-r from-purple-600/20 via-dark-surface to-pink-600/20 border border-neon-purple/30">
        <div className="relative z-10 space-y-4">
          <h1 className="hero-title">
            My Profile
          </h1>
          <p className="text-xl text-dark-muted max-w-2xl mx-auto">
            Manage your account, view achievements, and customize your experience
          </p>
        </div>
      </section>

      {/* Profile Card */}
      <section className="card-premium">
        <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
          {/* Avatar with Premium Styling */}
          <div className="relative group">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-gold-primary via-neon-purple to-neon-blue flex items-center justify-center shadow-lg shadow-purple-500/50 animate-float">
              {profile.avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={profile.avatar} alt="Avatar" className="w-32 h-32 rounded-full object-cover" />
              ) : (
                <User className="w-16 h-16 text-dark-bg" />
              )}
            </div>
            <button className="absolute bottom-0 right-0 w-12 h-12 bg-gradient-to-r from-neon-cyan to-neon-green rounded-full flex items-center justify-center text-dark-bg hover:shadow-neon-blue transition-all duration-300 shadow-lg group-hover:scale-110">
              <Camera className="w-6 h-6" />
            </button>
          </div>

          {/* Profile Info */}
          <div className="flex-1 text-center md:text-left space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-dark-text">{profile.name}</h2>
              <p className="text-dark-muted">@{profile.username}</p>
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <div className="inline-flex items-center space-x-2 bg-gold-primary/20 px-3 py-1 rounded-full">
                <Award className="w-4 h-4 text-gold-primary" />
                <span className="text-gold-primary font-semibold">{profile.vipLevel}</span>
              </div>
              <div className="inline-flex items-center space-x-2 bg-green-500/20 px-3 py-1 rounded-full">
                <Check className="w-4 h-4 text-green-500" />
                <span className="text-green-500">Verified</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-dark-muted" />
                <span className="text-dark-text">{profile.email}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-dark-muted" />
                <span className="text-dark-text">{profile.phone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-dark-muted" />
                <span className="text-dark-text">Joined {profile.joinDate}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-dark-muted" />
                <span className="text-dark-text">{profile.currency} • {profile.timezone}</span>
              </div>
            </div>

            <button className="btn-secondary">
              <Edit2 className="w-4 h-4 inline mr-2" />
              Edit Profile
            </button>
          </div>
        </div>
      </section>

      {/* Gaming Stats */}
      <section className="space-y-6">
        <h2 className="section-title text-2xl">Gaming Statistics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const colors = ['from-neon-blue to-neon-cyan', 'from-neon-green to-vibrant-green', 'from-neon-purple to-vibrant-purple', 'from-gold-primary to-yellow-400']
            return (
              <div key={stat.label} className="card-premium text-center animate-slide-up hover:shadow-premium" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-primary to-neon-purple mb-2">{stat.value}</div>
                <div className="text-sm text-dark-muted mb-3">{stat.label}</div>
                <div className={`flex items-center justify-center space-x-1 text-sm font-semibold px-3 py-1 rounded-full w-fit mx-auto ${
                  stat.trend === 'up' ? 'bg-neon-green/20 text-neon-green' : 'bg-red-500/20 text-red-400'
                }`}>
                  {stat.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingUp className="w-4 h-4 rotate-180" />}
                  <span>{stat.change}</span>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Achievements */}
      <section className="space-y-6">
        <h2 className="section-title text-2xl">Achievements</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`card-premium relative hover:scale-105 transition-all duration-300 animate-slide-up overflow-hidden group ${
                achievement.unlocked ? 'border border-gold-primary/60' : 'opacity-60'
              }`}
            >
              <div className="text-center space-y-3">
                <div className={`text-5xl transform group-hover:scale-110 transition-transform duration-300 ${achievement.unlocked ? '' : 'grayscale'}`}>
                  {achievement.icon}
                </div>
                <div>
                  <h3 className={`font-bold text-dark-text group-hover:text-gold-primary transition-colors ${
                    achievement.unlocked ? '' : 'text-dark-muted'
                  }`}>{achievement.name}</h3>
                  <p className="text-sm text-dark-muted">{achievement.description}</p>
                </div>
                {achievement.unlocked ? (
                  <div className="text-xs bg-neon-green/20 text-neon-green px-3 py-1 rounded-full inline-block font-semibold">
                    <Check className="w-4 h-4 inline mr-1" />
                    Unlocked {achievement.date}
                  </div>
                ) : (
                  <div className="text-xs bg-dark-card text-neon-blue px-3 py-1 rounded-full inline-block font-semibold">
                    Progress: {achievement.progress}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Settings */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-dark-text">Quick Settings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {preferences.map((category) => (
            <div key={category.category} className="card">
              <h3 className="font-semibold text-dark-text mb-4">{category.category}</h3>
              <div className="space-y-3">
                {category.items.map((item) => (
                  <div key={item} className="flex items-center justify-between">
                    <span className="text-sm text-dark-text">{item}</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-dark-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gold-primary"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Account Actions */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <button className="card text-left hover:border-gold-primary/50 transition-all duration-300">
          <div className="flex items-center space-x-3">
            <Settings className="w-5 h-5 text-gold-primary" />
            <div>
              <div className="font-semibold text-dark-text">Account Settings</div>
              <div className="text-sm text-dark-muted">Security, privacy, and more</div>
            </div>
          </div>
        </button>

        <button className="card text-left hover:border-gold-primary/50 transition-all duration-300">
          <div className="flex items-center space-x-3">
            <Shield className="w-5 h-5 text-blue-500" />
            <div>
              <div className="font-semibold text-dark-text">Security</div>
              <div className="text-sm text-dark-muted">2FA, password, login history</div>
            </div>
          </div>
        </button>

        <button className="card text-left hover:border-gold-primary/50 transition-all duration-300">
          <div className="flex items-center space-x-3">
            <Star className="w-5 h-5 text-purple-500" />
            <div>
              <div className="font-semibold text-dark-text">VIP Benefits</div>
              <div className="text-sm text-dark-muted">Exclusive rewards and perks</div>
            </div>
          </div>
        </button>
      </section>
    </div>
  )
}