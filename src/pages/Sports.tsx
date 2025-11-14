import { useState } from 'react';
import { SportEvent, BetSlipItem } from '../types';
import { useAuth } from '../context/AuthContext';

const Sports = () => {
  const { updateBalance } = useAuth();
  const [selectedSport, setSelectedSport] = useState('all');
  const [betSlip, setBetSlip] = useState<BetSlipItem[]>([]);
  const [stake, setStake] = useState<number>(10);

  const sports = ['all', 'football', 'basketball', 'tennis', 'cricket', 'boxing'];

  const events: SportEvent[] = [
    {
      id: '1',
      sport: 'football',
      league: 'Premier League',
      homeTeam: 'Manchester United',
      awayTeam: 'Arsenal',
      homeOdds: 2.5,
      drawOdds: 3.1,
      awayOdds: 2.8,
      startTime: new Date(),
      live: true,
    },
    {
      id: '2',
      sport: 'basketball',
      league: 'NBA',
      homeTeam: 'Lakers',
      awayTeam: 'Celtics',
      homeOdds: 1.9,
      awayOdds: 2.1,
      startTime: new Date(Date.now() + 900000),
      live: false,
    },
    {
      id: '3',
      sport: 'tennis',
      league: 'Grand Slam',
      homeTeam: 'Novak Djokovic',
      awayTeam: 'Rafael Nadal',
      homeOdds: 1.7,
      awayOdds: 2.3,
      startTime: new Date(Date.now() + 1800000),
      live: false,
    },
    {
      id: '4',
      sport: 'football',
      league: 'La Liga',
      homeTeam: 'Real Madrid',
      awayTeam: 'Barcelona',
      homeOdds: 2.2,
      drawOdds: 3.0,
      awayOdds: 3.3,
      startTime: new Date(Date.now() + 3600000),
      live: false,
    },
  ];

  const filteredEvents = selectedSport === 'all'
    ? events
    : events.filter(e => e.sport === selectedSport);

  const addToBetSlip = (eventId: string, selection: string, odds: number) => {
    const existing = betSlip.find(b => b.eventId === eventId);
    if (existing) {
      setBetSlip(betSlip.filter(b => b.eventId !== eventId));
    } else {
      setBetSlip([...betSlip, { eventId, selection, odds, stake }]);
    }
  };

  const placeBet = () => {
    const totalStake = betSlip.reduce((sum, bet) => sum + bet.stake, 0);
    const totalOdds = betSlip.reduce((prod, bet) => prod * bet.odds, 1);
    const potentialWin = totalStake * totalOdds;
    
    alert(`Bet placed! Total stake: $${totalStake.toFixed(2)}, Potential win: $${potentialWin.toFixed(2)}`);
    updateBalance(-totalStake);
    setBetSlip([]);
  };

  const totalOdds = betSlip.reduce((prod, bet) => prod * bet.odds, 1);
  const potentialWin = stake * totalOdds * betSlip.length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-dark-card rounded-xl p-6 border border-gold/20">
          <h1 className="text-3xl font-bold text-white mb-6">⚽ Sports Betting</h1>
          
          <div className="flex overflow-x-auto space-x-2 pb-4 scrollbar-hide">
            {sports.map(sport => (
              <button
                key={sport}
                onClick={() => setSelectedSport(sport)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  selectedSport === sport
                    ? 'bg-gold text-dark-bg font-semibold'
                    : 'bg-dark-hover text-gray-300 hover:bg-dark-hover/80'
                }`}
              >
                {sport.charAt(0).toUpperCase() + sport.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filteredEvents.map(event => (
            <div
              key={event.id}
              className="bg-dark-card rounded-xl p-6 border border-gold/20 hover:border-gold/40 transition-all animate-fadeIn"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm text-gray-400">{event.league}</span>
                    {event.live && (
                      <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">
                        LIVE
                      </span>
                    )}
                  </div>
                  <div className="text-lg font-semibold text-white">
                    {event.homeTeam} vs {event.awayTeam}
                  </div>
                  <div className="text-sm text-gray-400 mt-1">
                    {event.live ? 'In Progress' : event.startTime.toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => addToBetSlip(event.id, event.homeTeam, event.homeOdds)}
                  className={`p-4 rounded-lg border transition-all ${
                    betSlip.some(b => b.eventId === event.id && b.selection === event.homeTeam)
                      ? 'bg-gold border-gold text-dark-bg'
                      : 'bg-dark-hover border-gold/20 hover:border-gold'
                  }`}
                >
                  <div className="text-sm text-gray-400 mb-1">Home</div>
                  <div className="font-bold text-lg">{event.homeOdds.toFixed(2)}</div>
                </button>
                
                {event.drawOdds && (
                  <button
                    onClick={() => addToBetSlip(event.id, 'Draw', event.drawOdds!)}
                    className={`p-4 rounded-lg border transition-all ${
                      betSlip.some(b => b.eventId === event.id && b.selection === 'Draw')
                        ? 'bg-gold border-gold text-dark-bg'
                        : 'bg-dark-hover border-gold/20 hover:border-gold'
                    }`}
                  >
                    <div className="text-sm text-gray-400 mb-1">Draw</div>
                    <div className="font-bold text-lg">{event.drawOdds.toFixed(2)}</div>
                  </button>
                )}
                
                <button
                  onClick={() => addToBetSlip(event.id, event.awayTeam, event.awayOdds)}
                  className={`p-4 rounded-lg border transition-all ${
                    betSlip.some(b => b.eventId === event.id && b.selection === event.awayTeam)
                      ? 'bg-gold border-gold text-dark-bg'
                      : 'bg-dark-hover border-gold/20 hover:border-gold'
                  }`}
                >
                  <div className="text-sm text-gray-400 mb-1">Away</div>
                  <div className="font-bold text-lg">{event.awayOdds.toFixed(2)}</div>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-1">
        <div className="bg-dark-card rounded-xl p-6 border border-gold/20 sticky top-20">
          <h2 className="text-xl font-bold text-white mb-4">🎫 Bet Slip</h2>
          
          {betSlip.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <div className="text-4xl mb-2">🎯</div>
              <p>Select odds to add to bet slip</p>
            </div>
          ) : (
            <>
              <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                {betSlip.map((bet, index) => (
                  <div key={index} className="bg-dark-hover p-3 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div className="text-sm font-semibold text-white">{bet.selection}</div>
                      <button
                        onClick={() => setBetSlip(betSlip.filter((_, i) => i !== index))}
                        className="text-red-400 hover:text-red-500"
                      >
                        ✕
                      </button>
                    </div>
                    <div className="text-xs text-gray-400 mb-2">
                      Odds: {bet.odds.toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Stake per bet</label>
                  <input
                    type="number"
                    value={stake}
                    onChange={(e) => setStake(Number(e.target.value))}
                    className="w-full px-4 py-2 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold"
                    min="1"
                  />
                </div>

                <div className="bg-dark-hover p-4 rounded-lg space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Total Stake:</span>
                    <span className="text-white font-semibold">
                      ${(stake * betSlip.length).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Total Odds:</span>
                    <span className="text-white font-semibold">{totalOdds.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-gold/20 pt-2 flex justify-between">
                    <span className="text-gold font-semibold">Potential Win:</span>
                    <span className="text-gold font-bold text-lg">
                      ${potentialWin.toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={placeBet}
                  className="w-full bg-gold text-dark-bg font-bold py-3 rounded-lg hover:bg-gold-dark transition-colors"
                >
                  Place Bet
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sports;
