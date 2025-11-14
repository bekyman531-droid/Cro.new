import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const MiniGames = () => {
  const { user, updateBalance } = useAuth();
  const [selectedGame, setSelectedGame] = useState<string | null>(null);
  const [betAmount, setBetAmount] = useState(10);
  const [crashMultiplier, setCrashMultiplier] = useState(1.0);
  const [isPlaying, setIsPlaying] = useState(false);

  const playCrash = () => {
    setIsPlaying(true);
    const interval = setInterval(() => {
      setCrashMultiplier(prev => {
        const newValue = prev + 0.1;
        if (Math.random() < 0.05 * prev) {
          clearInterval(interval);
          setIsPlaying(false);
          updateBalance(-betAmount);
          alert(`💥 Crashed at ${prev.toFixed(2)}x! You lost $${betAmount}`);
          setCrashMultiplier(1.0);
          return 1.0;
        }
        return newValue;
      });
    }, 100);
  };

  const cashOut = () => {
    if (isPlaying) {
      setIsPlaying(false);
      const winAmount = betAmount * crashMultiplier;
      updateBalance(winAmount - betAmount);
      alert(`🎉 Cashed out at ${crashMultiplier.toFixed(2)}x! You won $${winAmount.toFixed(2)}!`);
      setCrashMultiplier(1.0);
    }
  };

  const playCoinToss = (choice: 'heads' | 'tails') => {
    const result = Math.random() < 0.5 ? 'heads' : 'tails';
    if (result === choice) {
      const winAmount = betAmount * 2;
      updateBalance(winAmount - betAmount);
      alert(`🎉 ${result.toUpperCase()}! You won $${winAmount}!`);
    } else {
      updateBalance(-betAmount);
      alert(`${result.toUpperCase()}! You lost $${betAmount}. Try again!`);
    }
  };

  const playDice = () => {
    const roll = Math.floor(Math.random() * 6) + 1;
    
    if (roll > 4) {
      const winAmount = betAmount * 1.5;
      updateBalance(winAmount - betAmount);
      alert(`🎲 Rolled ${roll}! You won ${winAmount.toFixed(2)}!`);
    } else {
      updateBalance(-betAmount);
      alert(`🎲 Rolled ${roll}. You lost ${betAmount}.`);
    }
  };

  const playSpinWheel = () => {
    const multipliers = [0, 1.2, 1.5, 2, 3, 5, 10, 0];
    const result = multipliers[Math.floor(Math.random() * multipliers.length)];
    
    if (result > 0) {
      const winAmount = betAmount * result;
      updateBalance(winAmount - betAmount);
      alert(`🎡 ${result}x! You won $${winAmount.toFixed(2)}!`);
    } else {
      updateBalance(-betAmount);
      alert(`Better luck next time! You lost $${betAmount}.`);
    }
  };

  const playAviator = () => {
    const flyHeight = (Math.random() * 10 + 1).toFixed(2);
    const crashPoint = (Math.random() * 8 + 1).toFixed(2);
    
    if (parseFloat(flyHeight) > parseFloat(crashPoint)) {
      const winAmount = betAmount * parseFloat(flyHeight);
      updateBalance(winAmount - betAmount);
      alert(`✈️ Flew to ${flyHeight}x! You won $${winAmount.toFixed(2)}!`);
    } else {
      updateBalance(-betAmount);
      alert(`✈️ Crashed at ${crashPoint}x! You lost $${betAmount}.`);
    }
  };

  const games = [
    {
      id: 'crash',
      name: 'Crash',
      icon: '🚀',
      description: 'Watch the multiplier grow, cash out before it crashes!',
      color: 'from-blue-500 to-purple-500',
      play: playCrash,
      special: true,
    },
    {
      id: 'cointoss',
      name: 'Coin Toss',
      icon: '🪙',
      description: 'Heads or Tails? Double your bet!',
      color: 'from-yellow-500 to-orange-500',
      play: null,
    },
    {
      id: 'dice',
      name: 'Dice',
      icon: '🎲',
      description: 'Roll higher than 4 to win',
      color: 'from-red-500 to-pink-500',
      play: playDice,
    },
    {
      id: 'spin',
      name: 'Spin & Win',
      icon: '🎡',
      description: 'Spin the wheel for multipliers up to 10x',
      color: 'from-green-500 to-teal-500',
      play: playSpinWheel,
    },
    {
      id: 'aviator',
      name: 'Aviator',
      icon: '✈️',
      description: 'Fly high and win big before crashing',
      color: 'from-indigo-500 to-blue-500',
      play: playAviator,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-dark-card rounded-xl p-6 border border-gold/20">
        <h1 className="text-3xl font-bold text-white mb-2">🎮 Mini Games</h1>
        <p className="text-gray-400">Quick, fun games with instant results</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((game, index) => (
          <div
            key={game.id}
            className="bg-dark-card rounded-xl border border-gold/20 hover:border-gold hover:scale-105 transition-all cursor-pointer animate-fadeIn overflow-hidden"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className={`bg-gradient-to-r ${game.color} p-8 text-center`}>
              <div className="text-6xl mb-2">{game.icon}</div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-2">{game.name}</h3>
              <p className="text-gray-400 mb-4">{game.description}</p>
              <button
                onClick={() => setSelectedGame(game.id)}
                className="w-full bg-gold text-dark-bg font-bold py-2 rounded-lg hover:bg-gold-dark transition-colors"
              >
                Play Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedGame && selectedGame === 'crash' && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-dark-card rounded-xl p-8 max-w-md w-full border border-gold animate-fadeIn">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">🚀 Crash</h2>
              <button
                onClick={() => {
                  setSelectedGame(null);
                  setIsPlaying(false);
                  setCrashMultiplier(1.0);
                }}
                className="text-gray-400 hover:text-white text-2xl"
              >
                ✕
              </button>
            </div>

            <div className="bg-dark-hover p-8 rounded-lg mb-6 text-center">
              <div className="text-6xl font-bold text-gold mb-2">
                {crashMultiplier.toFixed(2)}x
              </div>
              <div className="text-gray-400">Current Multiplier</div>
            </div>

            <div className="space-y-4">
              {!isPlaying && (
                <div>
                  <label className="block text-gray-400 mb-2">Bet Amount</label>
                  <input
                    type="number"
                    value={betAmount}
                    onChange={(e) => setBetAmount(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold"
                    min="1"
                    max={user?.balance || 0}
                  />
                </div>
              )}

              {isPlaying ? (
                <button
                  onClick={cashOut}
                  className="w-full bg-green-500 text-white font-bold py-3 rounded-lg hover:bg-green-600 transition-colors animate-pulse"
                >
                  Cash Out ${(betAmount * crashMultiplier).toFixed(2)}
                </button>
              ) : (
                <button
                  onClick={playCrash}
                  className="w-full bg-gold text-dark-bg font-bold py-3 rounded-lg hover:bg-gold-dark transition-colors"
                >
                  Start Game
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {selectedGame && selectedGame === 'cointoss' && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-dark-card rounded-xl p-8 max-w-md w-full border border-gold animate-fadeIn">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">🪙 Coin Toss</h2>
              <button
                onClick={() => setSelectedGame(null)}
                className="text-gray-400 hover:text-white text-2xl"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-gray-400 mb-2">Bet Amount</label>
                <input
                  type="number"
                  value={betAmount}
                  onChange={(e) => setBetAmount(Number(e.target.value))}
                  className="w-full px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold"
                  min="1"
                  max={user?.balance || 0}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => playCoinToss('heads')}
                  className="bg-gold text-dark-bg font-bold py-8 rounded-lg hover:bg-gold-dark transition-colors"
                >
                  <div className="text-4xl mb-2">👑</div>
                  <div>HEADS</div>
                </button>
                <button
                  onClick={() => playCoinToss('tails')}
                  className="bg-gold text-dark-bg font-bold py-8 rounded-lg hover:bg-gold-dark transition-colors"
                >
                  <div className="text-4xl mb-2">🦅</div>
                  <div>TAILS</div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedGame && !['crash', 'cointoss'].includes(selectedGame) && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-dark-card rounded-xl p-8 max-w-md w-full border border-gold animate-fadeIn">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">
                {games.find(g => g.id === selectedGame)?.icon}{' '}
                {games.find(g => g.id === selectedGame)?.name}
              </h2>
              <button
                onClick={() => setSelectedGame(null)}
                className="text-gray-400 hover:text-white text-2xl"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-gray-400 mb-2">Bet Amount</label>
                <input
                  type="number"
                  value={betAmount}
                  onChange={(e) => setBetAmount(Number(e.target.value))}
                  className="w-full px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold"
                  min="1"
                  max={user?.balance || 0}
                />
              </div>

              <button
                onClick={() => {
                  const game = games.find(g => g.id === selectedGame);
                  if (game && game.play && betAmount <= (user?.balance || 0)) {
                    game.play();
                  } else {
                    alert('Insufficient balance!');
                  }
                }}
                className="w-full bg-gold text-dark-bg font-bold py-3 rounded-lg hover:bg-gold-dark transition-colors"
              >
                Play Now
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-gradient-to-r from-gold/10 to-gold-dark/10 rounded-xl p-8 border border-gold/30">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-3xl font-bold text-gold mb-2">1,234</div>
            <div className="text-gray-400">Games Played Today</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-500 mb-2">$45,678</div>
            <div className="text-gray-400">Total Winnings Today</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-gold mb-2">98.5%</div>
            <div className="text-gray-400">Average RTP</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MiniGames;
