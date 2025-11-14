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
      {/* Header */}
      <section className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-primary to-gold-secondary">
          Sports Betting
        </h1>
        <p className="text-xl text-dark-muted max-w-2xl mx-auto">
          Bet on your favorite sports with competitive odds and live updates
        </p>
      </section>

      {/* Live Matches */}
      <section className="space-y-6">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          <h2 className="text-2xl font-bold text-dark-text">Live Matches</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {liveMatches.map((match) => (
            <div key={match.id} className="card border-l-4 border-red-500 animate-slide-up">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <span className="text-sm text-dark-muted">{match.league}</span>
                  <h3 className="text-lg font-semibold text-dark-text">{match.teams}</h3>
                </div>
                <span className="px-2 py-1 bg-red-500 text-white text-xs rounded-full animate-pulse">
                  LIVE
                </span>
              </div>
              <div className="flex justify-between items-center">
                <div className="text-2xl font-bold text-gold-primary">{match.score}</div>
                <div className="text-sm text-dark-muted">{match.time}</div>
              </div>
              <button className="w-full mt-4 btn-primary">
                Place Bet
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming Matches */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-dark-text">Upcoming Matches</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingMatches.map((match) => (
            <div key={match.id} className="card hover:border-gold-primary/50 transition-all duration-300 animate-slide-up">
              <div className="space-y-4">
                <div>
                  <span className="text-sm text-dark-muted">{match.league}</span>
                  <h3 className="text-lg font-semibold text-dark-text">{match.teams}</h3>
                </div>
                
                <div className="flex items-center space-x-2 text-dark-muted">
                  <Clock size={16} />
                  <span className="text-sm">{match.time}</span>
                </div>

                <div className="space-y-2">
                  <div className="text-sm text-dark-muted mb-2">Odds</div>
                  {match.sport === 'Tennis' ? (
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-dark-card p-2 rounded text-center">
                        <div className="text-xs text-dark-muted">Player 1</div>
                        <div className="font-bold text-gold-primary">{match.odds.player1}</div>
                      </div>
                      <div className="bg-dark-card p-2 rounded text-center">
                        <div className="text-xs text-dark-muted">Player 2</div>
                        <div className="font-bold text-gold-primary">{match.odds.player2}</div>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 gap-2">
                      {match.odds.home && (
                        <div className="bg-dark-card p-2 rounded text-center">
                          <div className="text-xs text-dark-muted">Home</div>
                          <div className="font-bold text-gold-primary">{match.odds.home}</div>
                        </div>
                      )}
                      {match.odds.draw && (
                        <div className="bg-dark-card p-2 rounded text-center">
                          <div className="text-xs text-dark-muted">Draw</div>
                          <div className="font-bold text-gold-primary">{match.odds.draw}</div>
                        </div>
                      )}
                      {match.odds.away && (
                        <div className="bg-dark-card p-2 rounded text-center">
                          <div className="text-xs text-dark-muted">Away</div>
                          <div className="font-bold text-gold-primary">{match.odds.away}</div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <button className="w-full btn-secondary">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Bets */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-dark-text">Popular Bets Today</h2>
        <div className="card">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-dark-card rounded-lg">
              <div className="flex items-center space-x-3">
                <TrendingUp className="w-5 h-5 text-green-500" />
                <span className="text-dark-text">Over 2.5 goals - Man Utd vs Liverpool</span>
              </div>
              <span className="text-gold-primary font-bold">1.95</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-dark-card rounded-lg">
              <div className="flex items-center space-x-3">
                <Star className="w-5 h-5 text-gold-primary" />
                <span className="text-dark-text">Lakers to win - Lakers vs Celtics</span>
              </div>
              <span className="text-gold-primary font-bold">1.85</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-dark-card rounded-lg">
              <div className="flex items-center space-x-3">
                <Trophy className="w-5 h-5 text-gold-primary" />
                <span className="text-dark-text">Djokovic to win - Djokovic vs Alcaraz</span>
              </div>
              <span className="text-gold-primary font-bold">1.65</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}