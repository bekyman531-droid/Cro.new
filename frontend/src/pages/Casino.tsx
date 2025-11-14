import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Casino = () => {
  const { user, updateBalance } = useAuth();
  const [selectedGame, setSelectedGame] = useState<string | null>(null);
  const [betAmount, setBetAmount] = useState(10);

  const playSlots = () => {
    const symbols = ['🍒', '🍋', '🍊', '🍇', '💎', '7️⃣'];
    const result = [
      symbols[Math.floor(Math.random() * symbols.length)],
      symbols[Math.floor(Math.random() * symbols.length)],
      symbols[Math.floor(Math.random() * symbols.length)],
    ];

    if (result[0] === result[1] && result[1] === result[2]) {
      const winAmount = betAmount * 10;
      updateBalance(winAmount - betAmount);
      alert(`🎉 JACKPOT! You won $${winAmount}! ${result.join(' ')}`);
    } else if (result[0] === result[1] || result[1] === result[2]) {
      const winAmount = betAmount * 2;
      updateBalance(winAmount - betAmount);
      alert(`🎊 You won $${winAmount}! ${result.join(' ')}`);
    } else {
      updateBalance(-betAmount);
      alert(`You lost $${betAmount}. ${result.join(' ')} - Try again!`);
    }
  };

  const playRoulette = () => {
    const numbers = Array.from({ length: 37 }, (_, i) => i);
    const result = numbers[Math.floor(Math.random() * numbers.length)];
    const bet = Math.floor(Math.random() * 37);

    if (result === bet) {
      const winAmount = betAmount * 35;
      updateBalance(winAmount - betAmount);
      alert(`🎉 Number ${result}! You won $${winAmount}!`);
    } else {
      updateBalance(-betAmount);
      alert(`Number ${result}. You lost $${betAmount}. Try again!`);
    }
  };

  const playBlackjack = () => {
    const playerScore = Math.floor(Math.random() * 10) + 12;
    const dealerScore = Math.floor(Math.random() * 10) + 12;

    if (playerScore > 21) {
      updateBalance(-betAmount);
      alert(`Bust! You: ${playerScore}, Dealer: ${dealerScore}. You lost $${betAmount}`);
    } else if (dealerScore > 21) {
      const winAmount = betAmount * 2;
      updateBalance(winAmount - betAmount);
      alert(`Dealer bust! You: ${playerScore}, Dealer: ${dealerScore}. You won $${winAmount}!`);
    } else if (playerScore > dealerScore) {
      const winAmount = betAmount * 2;
      updateBalance(winAmount - betAmount);
      alert(`You win! You: ${playerScore}, Dealer: ${dealerScore}. You won $${winAmount}!`);
    } else if (playerScore === dealerScore) {
      alert(`Push! You: ${playerScore}, Dealer: ${dealerScore}.`);
    } else {
      updateBalance(-betAmount);
      alert(`Dealer wins! You: ${playerScore}, Dealer: ${dealerScore}. You lost $${betAmount}`);
    }
  };

  const games = [
    {
      id: 'slots',
      name: 'Slot Machines',
      icon: '🎰',
      description: 'Match 3 symbols to win up to 10x',
      color: 'from-purple-500 to-pink-500',
      play: playSlots,
    },
    {
      id: 'roulette',
      name: 'Roulette',
      icon: '🎡',
      description: 'Bet on numbers 0-36',
      color: 'from-red-500 to-orange-500',
      play: playRoulette,
    },
    {
      id: 'blackjack',
      name: 'Blackjack',
      icon: '🃏',
      description: 'Beat the dealer to 21',
      color: 'from-green-500 to-teal-500',
      play: playBlackjack,
    },
  ];

  const popularSlots = [
    { name: 'Mega Fortune', rtp: '96.5%', jackpot: '$125,432' },
    { name: 'Book of Dead', rtp: '96.2%', jackpot: '$87,654' },
    { name: 'Starburst', rtp: '96.1%', jackpot: '$54,321' },
    { name: 'Gonzo\'s Quest', rtp: '95.9%', jackpot: '$43,210' },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-dark-card rounded-xl p-6 border border-gold/20">
        <h1 className="text-3xl font-bold text-white mb-2">🎰 Casino</h1>
        <p className="text-gray-400">Try your luck with our premium casino games</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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

      {selectedGame && (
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

              <div className="bg-dark-hover p-4 rounded-lg">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Your Balance:</span>
                  <span className="text-gold font-bold">${user?.balance.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Max Win:</span>
                  <span className="text-green-500 font-bold">
                    ${(betAmount * (selectedGame === 'roulette' ? 35 : selectedGame === 'slots' ? 10 : 2)).toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                onClick={() => {
                  const game = games.find(g => g.id === selectedGame);
                  if (game && betAmount <= (user?.balance || 0)) {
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

      <div className="bg-dark-card rounded-xl p-6 border border-gold/20">
        <h2 className="text-2xl font-bold text-white mb-6">🔥 Popular Slots</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {popularSlots.map((slot, index) => (
            <div
              key={index}
              className="bg-dark-hover p-4 rounded-lg border border-gold/10 hover:border-gold/30 transition-all cursor-pointer"
            >
              <div className="text-4xl mb-3 text-center">🎰</div>
              <h3 className="font-bold text-white mb-2">{slot.name}</h3>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">RTP:</span>
                  <span className="text-green-500">{slot.rtp}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Jackpot:</span>
                  <span className="text-gold">{slot.jackpot}</span>
                </div>
              </div>
              <button
                onClick={() => setSelectedGame('slots')}
                className="w-full mt-3 bg-gold/20 hover:bg-gold hover:text-dark-bg text-gold font-semibold py-2 rounded transition-colors"
              >
                Play
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-gold/10 to-gold-dark/10 rounded-xl p-8 border border-gold/30 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">🎁 Daily Casino Bonus</h2>
        <p className="text-gray-300 mb-6">
          Get 50 free spins every day! Just login and claim your bonus.
        </p>
        <button className="bg-gold text-dark-bg px-8 py-3 rounded-lg font-bold hover:bg-gold-dark transition-colors">
          Claim Free Spins
        </button>
      </div>
    </div>
  );
};

export default Casino;
