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
      {/* Hero Section with Premium Styling */}
      <section className="relative overflow-hidden rounded-2xl p-12 md:p-20 text-center space-y-8 bg-gradient-to-br from-dark-surface via-dark-card to-dark-surface border border-gold-primary/20">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(0, 217, 255, 0.2) 0%, transparent 50%)',
        }}></div>
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'radial-gradient(circle at 80% 80%, rgba(255, 16, 240, 0.2) 0%, transparent 50%)',
        }}></div>
        
        <div className="relative z-10 space-y-6">
          <h1 className="hero-title">
            Welcome to Gaming Platform
          </h1>
          <p className="text-xl text-dark-muted max-w-2xl mx-auto">
            Experience the ultimate gaming destination with sports betting, casino games, and exciting mini-games
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/sports" className="btn-primary">
              Start Playing
            </Link>
            <Link href="/wallet" className="btn-secondary">
              Add Funds
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          const colors = ['from-neon-blue to-neon-cyan', 'from-neon-green to-vibrant-green', 'from-neon-purple to-vibrant-purple']
          return (
            <div 
              key={stat.label} 
              className="card-premium text-center animate-slide-up hover:shadow-premium" 
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-12 h-12 bg-gradient-to-r ${colors[index]} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                <Icon className="w-6 h-6 text-dark-bg" />
              </div>
              <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-primary to-neon-purple">{stat.value}</div>
              <div className="text-dark-muted text-sm">{stat.label}</div>
            </div>
          )
        })}
      </section>

      {/* Features Section */}
      <section className="space-y-8">
        <h2 className="section-title text-center text-3xl">Choose Your Game</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Link
                key={feature.title}
                href={feature.href}
                className="feature-card animate-slide-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-15 transition-opacity duration-300`} />
                <div className="relative space-y-4">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${feature.color} flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <Icon size={32} className="text-white" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-dark-text group-hover:text-gold-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-dark-muted group-hover:text-dark-text transition-colors">{feature.description}</p>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Recent Activity */}
      <section className="space-y-6">
        <h2 className="section-title text-center text-3xl">Recent Activity</h2>
        <div className="card-premium">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-500/10 to-transparent rounded-lg border border-green-500/20 hover:border-green-500/50 transition-colors">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-neon-green"></div>
                <div>
                  <span className="text-dark-text font-medium">John won $500 in Blackjack</span>
                  <div className="text-xs text-green-400">WIN</div>
                </div>
              </div>
              <span className="text-dark-muted text-sm">2 min ago</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-gold-primary/10 to-transparent rounded-lg border border-gold-primary/20 hover:border-gold-primary/50 transition-colors">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-gold-primary rounded-full animate-pulse shadow-glow-gold"></div>
                <div>
                  <span className="text-dark-text font-medium">Sarah hit the jackpot on slots!</span>
                  <div className="text-xs text-gold-primary">JACKPOT</div>
                </div>
              </div>
              <span className="text-dark-muted text-sm">5 min ago</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-neon-blue/10 to-transparent rounded-lg border border-neon-blue/20 hover:border-neon-blue/50 transition-colors">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-neon-blue rounded-full animate-pulse shadow-neon-blue"></div>
                <div>
                  <span className="text-dark-text font-medium">Mike won $1,200 on sports bet</span>
                  <div className="text-xs text-neon-blue">SPORTS</div>
                </div>
              </div>
              <span className="text-dark-muted text-sm">10 min ago</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}