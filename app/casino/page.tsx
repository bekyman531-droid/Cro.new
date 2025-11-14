import { Dice1, Crown, Sparkles, TrendingUp, Clock, Users } from 'lucide-react'

const casinoGames = [
  {
    id: 1,
    name: 'Blackjack',
    category: 'Card Games',
    minBet: 10,
    maxBet: 1000,
    rtp: '99.5%',
    players: 245,
    trending: true,
    icon: '♠️'
  },
  {
    id: 2,
    name: 'European Roulette',
    category: 'Table Games',
    minBet: 5,
    maxBet: 500,
    rtp: '97.3%',
    players: 189,
    trending: false,
    icon: '🎰'
  },
  {
    id: 3,
    name: 'Mega Moolah',
    category: 'Slots',
    minBet: 1,
    maxBet: 100,
    rtp: '88.12%',
    players: 567,
    trending: true,
    icon: '💰',
    jackpot: '$5,234,567'
  },
  {
    id: 4,
    name: 'Texas Hold\'em',
    category: 'Poker',
    minBet: 20,
    maxBet: 2000,
    rtp: '98.5%',
    players: 123,
    trending: false,
    icon: '🃏'
  },
  {
    id: 5,
    name: 'Baccarat',
    category: 'Card Games',
    minBet: 10,
    maxBet: 1500,
    rtp: '98.9%',
    players: 89,
    trending: false,
    icon: '👑'
  },
  {
    id: 6,
    name: 'Lightning Dice',
    category: 'Dice Games',
    minBet: 1,
    maxBet: 200,
    rtp: '96.21%',
    players: 234,
    trending: true,
    icon: '🎲'
  }
]

const liveCasinoGames = [
  {
    id: 1,
    name: 'Live Blackjack',
    dealer: 'Sarah',
    players: 8/10,
    minBet: 25,
    broadcast: 'HD'
  },
  {
    id: 2,
    name: 'Live Roulette',
    dealer: 'Mike',
    players: 12/15,
    minBet: 10,
    broadcast: '4K'
  },
  {
    id: 3,
    name: 'Live Baccarat',
    dealer: 'Emma',
    players: 6/8,
    minBet: 50,
    broadcast: 'HD'
  }
]

export default function CasinoPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header with Premium Styling */}
      <section className="relative overflow-hidden rounded-2xl p-12 md:p-16 text-center space-y-4 bg-gradient-to-r from-red-600/20 via-dark-surface to-pink-600/20 border border-neon-purple/30">
        <div className="relative z-10 space-y-4">
          <h1 className="hero-title">
            Casino Games
          </h1>
          <p className="text-xl text-dark-muted max-w-2xl mx-auto">
            Experience world-class casino games with live dealers and massive jackpots
          </p>
        </div>
      </section>

      {/* Jackpot Banner with Enhanced Styling */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-gold-primary via-neon-purple to-neon-blue p-8 text-center animate-glow shadow-premium">
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 70%)',
        }}></div>
        <div className="relative z-10">
          <Sparkles className="w-16 h-16 text-dark-bg mx-auto mb-4 animate-bounce-in" />
          <h2 className="text-3xl md:text-4xl font-bold text-dark-bg mb-2">Mega Jackpot</h2>
          <div className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-dark-bg via-yellow-300 to-dark-bg mb-6 animate-glow">
            $5,234,567
          </div>
          <button className="bg-dark-bg text-gold-primary px-8 py-3 rounded-lg font-semibold hover:bg-dark-card hover:shadow-glow-gold transition-all duration-300 shadow-lg">
            Play Now
          </button>
        </div>
      </section>

      {/* Live Casino */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-lg shadow-red-500"></div>
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">Live Casino</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {liveCasinoGames.map((game) => (
            <div key={game.id} className="card-neon border-l-4 border-red-500 animate-slide-up hover:shadow-neon-blue">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold text-dark-text">{game.name}</h3>
                    <p className="text-sm text-neon-blue">Dealer: {game.dealer}</p>
                  </div>
                  <div className="flex items-center space-x-2 px-3 py-1 bg-red-500/20 rounded-full">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-red-400 font-semibold">LIVE</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm p-3 bg-dark-card rounded-lg">
                  <div>
                    <span className="text-dark-muted text-xs">Players</span>
                    <div className="font-semibold text-neon-cyan mt-1">{game.players}</div>
                  </div>
                  <div>
                    <span className="text-dark-muted text-xs">Min Bet</span>
                    <div className="font-semibold text-gold-primary mt-1">${game.minBet}</div>
                  </div>
                </div>

                <div className="flex items-center space-x-2 px-3 py-2 bg-gold-primary/10 rounded-lg border border-gold-primary/30">
                  <div className="w-2 h-2 bg-gold-primary rounded-full"></div>
                  <span className="text-xs text-gold-primary font-semibold">{game.broadcast} Quality</span>
                </div>

                <button className="w-full btn-vibrant">
                  Join Table
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Games */}
      <section className="space-y-6">
        <h2 className="section-title text-2xl">Popular Games</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {casinoGames.map((game) => (
            <div key={game.id} className="card-premium hover:scale-105 transition-all duration-300 animate-slide-up relative overflow-hidden group">
              {game.trending && (
                <div className="absolute top-3 right-3 z-10 bg-gradient-to-r from-neon-green to-vibrant-green text-dark-bg text-xs px-3 py-1 rounded-full flex items-center space-x-1 shadow-lg">
                  <TrendingUp size={12} />
                  <span className="font-semibold">Trending</span>
                </div>
              )}
              
              {game.jackpot && (
                <div className="absolute top-3 left-3 z-10 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs px-3 py-1 rounded-full font-semibold shadow-lg animate-pulse">
                  💎 JACKPOT
                </div>
              )}

              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-5xl mb-3 transform group-hover:scale-110 transition-transform duration-300">{game.icon}</div>
                  <h3 className="text-xl font-bold text-dark-text group-hover:text-gold-primary transition-colors">{game.name}</h3>
                  <p className="text-sm text-neon-blue font-semibold">{game.category}</p>
                </div>

                <div className="grid grid-cols-2 gap-3 p-3 bg-dark-card rounded-lg text-sm">
                  <div className="text-center">
                    <span className="text-dark-muted text-xs">Min Bet</span>
                    <div className="font-semibold text-neon-green mt-1">${game.minBet}</div>
                  </div>
                  <div className="text-center">
                    <span className="text-dark-muted text-xs">Max Bet</span>
                    <div className="font-semibold text-neon-purple mt-1">${game.maxBet}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm p-2 bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Users size={16} className="text-neon-cyan" />
                    <span className="text-neon-cyan">{game.players}</span>
                  </div>
                  <div>
                    <span className="text-dark-muted">RTP: </span>
                    <span className="font-semibold text-neon-green">{game.rtp}</span>
                  </div>
                </div>

                {game.jackpot && (
                  <div className="text-center p-3 bg-gradient-to-r from-gold-primary/20 to-red-500/20 rounded-lg border border-gold-primary/30">
                    <div className="text-xs text-dark-muted">Jackpot Prize</div>
                    <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-primary to-red-400 mt-1">{game.jackpot}</div>
                  </div>
                )}

                <button className="w-full btn-vibrant">
                  Play Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}