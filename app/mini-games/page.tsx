import { Gamepad2, Zap, Trophy, Clock, Star, Play } from 'lucide-react'

const miniGames = [
  {
    id: 1,
    name: 'Crash',
    category: 'Instant Win',
    description: 'Cash out before the crash!',
    minBet: 1,
    maxBet: 1000,
    players: 892,
    multiplier: '1000x',
    difficulty: 'Easy',
    icon: '🚀',
    new: false
  },
  {
    id: 2,
    name: 'Mines',
    category: 'Strategy',
    description: 'Find the gems without hitting mines',
    minBet: 0.5,
    maxBet: 500,
    players: 456,
    multiplier: '100x',
    difficulty: 'Medium',
    icon: '💣',
    new: false
  },
  {
    id: 3,
    name: 'Plinko',
    category: 'Luck',
    description: 'Drop the ball and watch it bounce',
    minBet: 0.1,
    maxBet: 200,
    players: 1234,
    multiplier: '1000x',
    difficulty: 'Easy',
    icon: '🎯',
    new: true
  },
  {
    id: 4,
    name: 'Dice',
    category: 'Classic',
    description: 'Predict the roll of the dice',
    minBet: 0.1,
    maxBet: 100,
    players: 678,
    multiplier: '50x',
    difficulty: 'Easy',
    icon: '🎲',
    new: false
  },
  {
    id: 5,
    name: 'Wheel',
    category: 'Luck',
    description: 'Spin the wheel for instant wins',
    minBet: 1,
    maxBet: 500,
    players: 345,
    multiplier: '100x',
    difficulty: 'Easy',
    icon: '🎡',
    new: false
  },
  {
    id: 6,
    name: 'Tower',
    category: 'Strategy',
    description: 'Build the tower without it falling',
    minBet: 2,
    maxBet: 1000,
    players: 234,
    multiplier: '500x',
    difficulty: 'Hard',
    icon: '🏗️',
    new: true
  }
]

const topWinners = [
  { player: 'AlexW', game: 'Crash', amount: '$5,234', multiplier: '234x' },
  { player: 'SarahK', game: 'Mines', amount: '$3,456', multiplier: '89x' },
  { player: 'MikeR', game: 'Plinko', amount: '$2,789', multiplier: '156x' },
  { player: 'EmmaL', game: 'Dice', amount: '$1,234', multiplier: '45x' },
]

const liveGames = [
  { game: 'Crash', currentMultiplier: '2.45x', players: 234 },
  { game: 'Mines', round: 'Round 89', players: 123 },
  { game: 'Plinko', lastWin: '$234', players: 456 },
]

export default function MiniGamesPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header with Premium Styling */}
      <section className="relative overflow-hidden rounded-2xl p-12 md:p-16 text-center space-y-4 bg-gradient-to-r from-green-600/20 via-dark-surface to-teal-600/20 border border-neon-green/30">
        <div className="relative z-10 space-y-4">
          <h1 className="hero-title">
            Mini-Games
          </h1>
          <p className="text-xl text-dark-muted max-w-2xl mx-auto">
            Quick and exciting games for instant entertainment and big wins
          </p>
        </div>
      </section>

      {/* Live Games */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-lg shadow-green-500"></div>
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-neon-cyan">Live Now</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {liveGames.map((game, index) => (
            <div key={index} className="card-neon border-l-4 border-green-500 animate-slide-up hover:shadow-neon-green">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-dark-text">{game.game}</h3>
                  <div className="flex items-center space-x-2 px-3 py-1 bg-green-500/20 rounded-full">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-green-400 font-semibold">LIVE</span>
                  </div>
                </div>
                <div className="text-center p-3 bg-dark-card rounded-lg">
                  <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-gold-primary">
                    {game.currentMultiplier || game.lastWin}
                  </div>
                  <div className="text-sm text-neon-blue mt-1">
                    {game.round || 'Last Win'}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-neon-cyan">
                    <Gamepad2 size={16} />
                    <span className="text-sm font-medium">{game.players} playing</span>
                  </div>
                  <button className="btn-vibrant py-2 px-4 text-sm">
                    Join
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Games Grid */}
      <section className="space-y-6">
        <h2 className="section-title text-2xl">All Games</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {miniGames.map((game) => (
            <div key={game.id} className="card-premium hover:scale-105 transition-all duration-300 animate-slide-up relative group overflow-hidden">
              {game.new && (
                <div className="absolute top-3 right-3 z-10 bg-gradient-to-r from-neon-green to-neon-cyan text-dark-bg text-xs px-3 py-1 rounded-full animate-pulse font-semibold shadow-lg">
                  ✨ NEW
                </div>
              )}

              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-5xl mb-3 transform group-hover:scale-125 transition-transform duration-300">
                    {game.icon}
                  </div>
                  <h3 className="text-xl font-bold text-dark-text group-hover:text-gold-primary transition-colors">{game.name}</h3>
                  <p className="text-sm text-neon-blue font-semibold">{game.category}</p>
                  <p className="text-xs text-dark-muted mt-2">{game.description}</p>
                </div>

                <div className="space-y-3 p-3 bg-dark-card rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-dark-muted">Bet Range</span>
                    <span className="text-sm font-semibold text-neon-green">
                      ${game.minBet} - ${game.maxBet}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-xs text-dark-muted">Max Multiplier</span>
                    <span className="text-sm font-bold text-gold-primary">{game.multiplier}</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-xs text-dark-muted">Difficulty</span>
                    <span className={`text-sm font-semibold px-2 py-1 rounded-full ${
                      game.difficulty === 'Easy' ? 'bg-neon-green/20 text-neon-green' :
                      game.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {game.difficulty}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-neon-cyan">
                      <Gamepad2 size={16} />
                      <span className="text-sm font-medium">{game.players}</span>
                    </div>
                    <Play size={16} className="text-neon-purple" />
                  </div>
                </div>

                <button className="w-full btn-vibrant">
                  Play Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Top Winners */}
      <section className="space-y-6">
        <h2 className="section-title text-2xl">Top Winners Today</h2>
        <div className="card-premium">
          <div className="space-y-3">
            {topWinners.map((winner, index) => (
              <div key={index} className={`flex items-center justify-between p-4 rounded-lg transition-all duration-300 ${
                index === 0 ? 'bg-gradient-to-r from-gold-primary/20 to-transparent border border-gold-primary/50' :
                index === 1 ? 'bg-gradient-to-r from-neon-silver/20 to-transparent border border-gray-400/50' :
                'bg-gradient-to-r from-red-600/20 to-transparent border border-red-500/50'
              } hover:shadow-lg`}>
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br flex items-center justify-center text-white font-bold text-lg shadow-lg ${
                    index === 0 ? 'from-gold-primary to-yellow-500' :
                    index === 1 ? 'from-gray-400 to-gray-600' :
                    'from-red-600 to-red-800'
                  }`}>
                    {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                  </div>
                  <div>
                    <div className="font-bold text-dark-text">{winner.player}</div>
                    <div className="text-sm text-neon-blue">{winner.game}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-lg text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-gold-primary">{winner.amount}</div>
                  <div className="text-sm text-neon-purple font-semibold">{winner.multiplier}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}