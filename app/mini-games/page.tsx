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
      {/* Header */}
      <section className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-primary to-gold-secondary">
          Mini-Games
        </h1>
        <p className="text-xl text-dark-muted max-w-2xl mx-auto">
          Quick and exciting games for instant entertainment and big wins
        </p>
      </section>

      {/* Live Games */}
      <section className="space-y-6">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <h2 className="text-2xl font-bold text-dark-text">Live Now</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {liveGames.map((game, index) => (
            <div key={index} className="card border-l-4 border-green-500 animate-slide-up">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-dark-text">{game.game}</h3>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-green-500">LIVE</span>
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gold-primary">
                    {game.currentMultiplier || game.lastWin}
                  </div>
                  <div className="text-sm text-dark-muted">
                    {game.round || 'Last Win'}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Gamepad2 size={16} className="text-dark-muted" />
                    <span className="text-sm text-dark-muted">{game.players} playing</span>
                  </div>
                  <button className="btn-primary py-2 px-4 text-sm">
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
        <h2 className="text-2xl font-bold text-dark-text">All Games</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {miniGames.map((game) => (
            <div key={game.id} className="card hover:scale-105 transition-all duration-300 animate-slide-up relative group">
              {game.new && (
                <div className="absolute top-2 right-2 bg-gradient-to-r from-green-500 to-teal-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">
                  NEW
                </div>
              )}

              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">
                    {game.icon}
                  </div>
                  <h3 className="text-xl font-bold text-dark-text">{game.name}</h3>
                  <p className="text-sm text-dark-muted">{game.category}</p>
                  <p className="text-xs text-dark-muted mt-2">{game.description}</p>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-dark-muted">Bet Range</span>
                    <span className="text-sm font-semibold text-dark-text">
                      ${game.minBet} - ${game.maxBet}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm text-dark-muted">Max Multiplier</span>
                    <span className="text-sm font-bold text-gold-primary">{game.multiplier}</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm text-dark-muted">Difficulty</span>
                    <span className={`text-sm font-semibold ${
                      game.difficulty === 'Easy' ? 'text-green-500' :
                      game.difficulty === 'Medium' ? 'text-yellow-500' : 'text-red-500'
                    }`}>
                      {game.difficulty}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Gamepad2 size={16} className="text-dark-muted" />
                      <span className="text-sm text-dark-muted">{game.players} playing</span>
                    </div>
                    <Play size={16} className="text-gold-primary" />
                  </div>
                </div>

                <button className="w-full btn-primary">
                  Play Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Top Winners */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-dark-text">Top Winners Today</h2>
        <div className="card">
          <div className="space-y-4">
            {topWinners.map((winner, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-dark-card rounded-lg hover:bg-dark-surface transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-gold-primary to-gold-secondary flex items-center justify-center text-dark-bg font-bold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-semibold text-dark-text">{winner.player}</div>
                    <div className="text-sm text-dark-muted">{winner.game}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-gold-primary">{winner.amount}</div>
                  <div className="text-sm text-dark-muted">{winner.multiplier}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}