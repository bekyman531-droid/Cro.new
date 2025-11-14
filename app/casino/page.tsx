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
      {/* Header */}
      <section className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-primary to-gold-secondary">
          Casino Games
        </h1>
        <p className="text-xl text-dark-muted max-w-2xl mx-auto">
          Experience world-class casino games with live dealers and massive jackpots
        </p>
      </section>

      {/* Jackpot Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-gold-primary to-gold-secondary p-8 text-center animate-pulse-gold">
        <div className="relative z-10">
          <Sparkles className="w-12 h-12 text-dark-bg mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-dark-bg mb-2">Mega Jackpot</h2>
          <div className="text-5xl font-bold text-dark-bg mb-4">$5,234,567</div>
          <button className="bg-dark-bg text-gold-primary px-8 py-3 rounded-lg font-semibold hover:bg-dark-card transition-colors">
            Play Now
          </button>
        </div>
      </section>

      {/* Live Casino */}
      <section className="space-y-6">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          <h2 className="text-2xl font-bold text-dark-text">Live Casino</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {liveCasinoGames.map((game) => (
            <div key={game.id} className="card border-l-4 border-red-500 animate-slide-up">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold text-dark-text">{game.name}</h3>
                    <p className="text-sm text-dark-muted">Dealer: {game.dealer}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-xs text-green-500">LIVE</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-dark-muted">Players</span>
                    <div className="font-semibold text-dark-text">{game.players}</div>
                  </div>
                  <div>
                    <span className="text-dark-muted">Min Bet</span>
                    <div className="font-semibold text-gold-primary">${game.minBet}</div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-gold-primary rounded-full"></div>
                  <span className="text-xs text-gold-primary">{game.broadcast} Quality</span>
                </div>

                <button className="w-full btn-primary">
                  Join Table
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Games */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-dark-text">Popular Games</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {casinoGames.map((game) => (
            <div key={game.id} className="card hover:scale-105 transition-all duration-300 animate-slide-up relative">
              {game.trending && (
                <div className="absolute top-2 right-2 bg-gradient-to-r from-gold-primary to-gold-secondary text-dark-bg text-xs px-2 py-1 rounded-full flex items-center space-x-1">
                  <TrendingUp size={12} />
                  <span>Trending</span>
                </div>
              )}
              
              {game.jackpot && (
                <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  JACKPOT
                </div>
              )}

              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-4xl mb-2">{game.icon}</div>
                  <h3 className="text-xl font-bold text-dark-text">{game.name}</h3>
                  <p className="text-sm text-dark-muted">{game.category}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-dark-muted">Min Bet</span>
                    <div className="font-semibold text-dark-text">${game.minBet}</div>
                  </div>
                  <div>
                    <span className="text-dark-muted">Max Bet</span>
                    <div className="font-semibold text-dark-text">${game.maxBet}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Users size={16} className="text-dark-muted" />
                    <span className="text-sm text-dark-muted">{game.players} playing</span>
                  </div>
                  <div className="text-sm">
                    <span className="text-dark-muted">RTP: </span>
                    <span className="font-semibold text-green-500">{game.rtp}</span>
                  </div>
                </div>

                {game.jackpot && (
                  <div className="text-center p-2 bg-gold-primary/10 rounded-lg">
                    <div className="text-sm text-dark-muted">Jackpot</div>
                    <div className="text-xl font-bold text-gold-primary">{game.jackpot}</div>
                  </div>
                )}

                <button className="w-full btn-secondary">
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