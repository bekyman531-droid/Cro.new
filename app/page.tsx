import Link from 'next/link'
import { Trophy, Dice1, Gamepad2, TrendingUp, Users, Gift } from 'lucide-react'

const features = [
  {
    title: 'Sports Betting',
    description: 'Bet on your favorite sports with competitive odds',
    icon: Trophy,
    href: '/sports',
    color: 'from-blue-500 to-purple-600'
  },
  {
    title: 'Casino Games',
    description: 'Experience the thrill of world-class casino games',
    icon: Dice1,
    href: '/casino',
    color: 'from-red-500 to-pink-600'
  },
  {
    title: 'Mini-Games',
    description: 'Quick and fun games for instant entertainment',
    icon: Gamepad2,
    href: '/mini-games',
    color: 'from-green-500 to-teal-600'
  }
]

const stats = [
  { label: 'Active Players', value: '50K+', icon: Users },
  { label: 'Daily Winners', value: '1.2K', icon: TrendingUp },
  { label: 'Games Available', value: '500+', icon: Gift },
]

export default function HomePage() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Section */}
      <section className="text-center space-y-6 py-12">
        <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-primary to-gold-secondary animate-pulse-gold">
          Welcome to Gaming Platform
        </h1>
        <p className="text-xl text-dark-muted max-w-2xl mx-auto">
          Experience the ultimate gaming destination with sports betting, casino games, and exciting mini-games
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/sports" className="btn-primary">
            Start Playing
          </Link>
          <Link href="/wallet" className="btn-secondary">
            Add Funds
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="card text-center animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
              <Icon className="w-8 h-8 text-gold-primary mx-auto mb-2" />
              <div className="text-3xl font-bold text-gold-primary">{stat.value}</div>
              <div className="text-dark-muted">{stat.label}</div>
            </div>
          )
        })}
      </section>

      {/* Features */}
      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-center text-gold-primary">Choose Your Game</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Link
                key={feature.title}
                href={feature.href}
                className="group relative overflow-hidden card hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                <div className="relative">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={32} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-dark-text mb-2 group-hover:text-gold-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-dark-muted">{feature.description}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Recent Activity */}
      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-center text-gold-primary">Recent Activity</h2>
        <div className="card">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-dark-card rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-dark-text">John won $500 in Blackjack</span>
              </div>
              <span className="text-dark-muted text-sm">2 min ago</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-dark-card rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-gold-primary rounded-full animate-pulse"></div>
                <span className="text-dark-text">Sarah hit the jackpot on slots!</span>
              </div>
              <span className="text-dark-muted text-sm">5 min ago</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-dark-card rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <span className="text-dark-text">Mike won $1,200 on sports bet</span>
              </div>
              <span className="text-dark-muted text-sm">10 min ago</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}