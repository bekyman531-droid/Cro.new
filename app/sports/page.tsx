import { Trophy, TrendingUp, Clock, Star } from 'lucide-react'

const upcomingMatches = [
  {
    id: 1,
    sport: 'Football',
    league: 'Premier League',
    teams: 'Manchester United vs Liverpool',
    time: '2:00 PM',
    odds: {
      home: 2.45,
      draw: 3.20,
      away: 2.80
    }
  },
  {
    id: 2,
    sport: 'Basketball',
    league: 'NBA',
    teams: 'Lakers vs Celtics',
    time: '8:30 PM',
    odds: {
      home: 1.85,
      away: 2.10
    }
  },
  {
    id: 3,
    sport: 'Tennis',
    league: 'Wimbledon',
    teams: 'Djokovic vs Alcaraz',
    time: 'Tomorrow 3:00 PM',
    odds: {
      player1: 1.65,
      player2: 2.25
    }
  }
]

const liveMatches = [
  {
    id: 1,
    sport: 'Football',
    league: 'Champions League',
    teams: 'Real Madrid vs Bayern Munich',
    score: '2 - 1',
    time: '67\'',
    status: 'live'
  },
  {
    id: 2,
    sport: 'Tennis',
    league: 'US Open',
    teams: 'Swiatek vs Rybakina',
    score: '6-4, 3-2',
    time: 'Set 2',
    status: 'live'
  }
]

export default function SportsPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header with Premium Styling */}
      <section className="relative overflow-hidden rounded-2xl p-12 md:p-16 text-center space-y-4 bg-gradient-to-r from-blue-600/20 via-dark-surface to-purple-600/20 border border-neon-blue/30">
        <div className="relative z-10 space-y-4">
          <h1 className="hero-title">
            Sports Betting
          </h1>
          <p className="text-xl text-dark-muted max-w-2xl mx-auto">
            Bet on your favorite sports with competitive odds and live updates
          </p>
        </div>
      </section>

      {/* Live Matches */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-lg shadow-red-500"></div>
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">Live Matches</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {liveMatches.map((match) => (
            <div key={match.id} className="card-neon border-l-4 border-red-500 animate-slide-up hover:shadow-lg">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-xs text-neon-blue font-semibold uppercase">{match.league}</span>
                  <h3 className="text-lg font-semibold text-dark-text mt-1">{match.teams}</h3>
                </div>
                <span className="px-3 py-1 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs rounded-full animate-pulse font-semibold">
                  🔴 LIVE
                </span>
              </div>
              <div className="flex justify-between items-center mb-4 p-3 bg-dark-card rounded-lg">
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-primary to-yellow-400">{match.score}</div>
                <div className="text-sm text-neon-blue font-semibold">{match.time}</div>
              </div>
              <button className="w-full btn-vibrant">
                Place Bet
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming Matches */}
      <section className="space-y-6">
        <h2 className="section-title text-2xl">Upcoming Matches</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingMatches.map((match) => (
            <div key={match.id} className="card-premium hover:shadow-premium transition-all duration-300 animate-slide-up">
              <div className="space-y-4">
                <div>
                  <span className="text-xs text-neon-blue font-semibold uppercase">{match.league}</span>
                  <h3 className="text-lg font-semibold text-dark-text mt-1">{match.teams}</h3>
                </div>
                
                <div className="flex items-center space-x-2 text-neon-blue">
                  <Clock size={16} />
                  <span className="text-sm font-medium">{match.time}</span>
                </div>

                <div className="space-y-2">
                  <div className="text-sm text-neon-cyan font-semibold mb-3">Odds</div>
                  {match.sport === 'Tennis' ? (
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-gradient-to-br from-vibrant-blue/20 to-dark-card p-3 rounded-lg text-center border border-vibrant-blue/30">
                        <div className="text-xs text-neon-blue font-semibold">Player 1</div>
                        <div className="font-bold text-lg text-gold-primary mt-1">{match.odds.player1}</div>
                      </div>
                      <div className="bg-gradient-to-br from-vibrant-purple/20 to-dark-card p-3 rounded-lg text-center border border-vibrant-purple/30">
                        <div className="text-xs text-neon-purple font-semibold">Player 2</div>
                        <div className="font-bold text-lg text-gold-primary mt-1">{match.odds.player2}</div>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 gap-2">
                      {match.odds.home && (
                        <div className="bg-gradient-to-br from-green-500/20 to-dark-card p-3 rounded-lg text-center border border-green-500/30">
                          <div className="text-xs text-neon-green font-semibold">Home</div>
                          <div className="font-bold text-lg text-green-400 mt-1">{match.odds.home}</div>
                        </div>
                      )}
                      {match.odds.draw && (
                        <div className="bg-gradient-to-br from-gold-primary/20 to-dark-card p-3 rounded-lg text-center border border-gold-primary/30">
                          <div className="text-xs text-gold-primary font-semibold">Draw</div>
                          <div className="font-bold text-lg text-gold-primary mt-1">{match.odds.draw}</div>
                        </div>
                      )}
                      {match.odds.away && (
                        <div className="bg-gradient-to-br from-red-500/20 to-dark-card p-3 rounded-lg text-center border border-red-500/30">
                          <div className="text-xs text-red-400 font-semibold">Away</div>
                          <div className="font-bold text-lg text-red-400 mt-1">{match.odds.away}</div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <button className="w-full btn-secondary hover:shadow-neon-blue">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Bets */}
      <section className="space-y-6">
        <h2 className="section-title text-2xl">Popular Bets Today</h2>
        <div className="card-premium">
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-500/10 to-transparent rounded-lg border border-green-500/30 hover:border-green-500/60 transition-colors">
              <div className="flex items-center space-x-3">
                <TrendingUp className="w-5 h-5 text-green-400" />
                <span className="text-dark-text">Over 2.5 goals - Man Utd vs Liverpool</span>
              </div>
              <span className="text-lg font-bold text-green-400">1.95</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-gold-primary/10 to-transparent rounded-lg border border-gold-primary/30 hover:border-gold-primary/60 transition-colors">
              <div className="flex items-center space-x-3">
                <Star className="w-5 h-5 text-gold-primary" />
                <span className="text-dark-text">Lakers to win - Lakers vs Celtics</span>
              </div>
              <span className="text-lg font-bold text-gold-primary">1.85</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-neon-purple/10 to-transparent rounded-lg border border-neon-purple/30 hover:border-neon-purple/60 transition-colors">
              <div className="flex items-center space-x-3">
                <Trophy className="w-5 h-5 text-neon-purple" />
                <span className="text-dark-text">Djokovic to win - Djokovic vs Alcaraz</span>
              </div>
              <span className="text-lg font-bold text-neon-purple">1.65</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}