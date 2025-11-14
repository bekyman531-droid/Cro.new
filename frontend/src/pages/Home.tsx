import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  const features = [
    { icon: '⚽', title: 'Sports Betting', desc: 'Live odds on 1000+ events', link: '/sports' },
    { icon: '🎰', title: 'Casino', desc: 'Slots, Roulette & more', link: '/casino' },
    { icon: '🎮', title: 'Mini Games', desc: 'Crash, Dice, Aviator', link: '/mini-games' },
    { icon: '💰', title: 'Wallet', desc: 'Fast deposits & withdrawals', link: '/wallet' },
  ];

  const liveEvents = [
    { sport: 'Football', teams: 'Man Utd vs Arsenal', odds: '2.5 / 3.1 / 2.8', time: 'LIVE' },
    { sport: 'Basketball', teams: 'Lakers vs Celtics', odds: '1.9 / 2.1', time: '15 min' },
    { sport: 'Tennis', teams: 'Djokovic vs Nadal', odds: '1.7 / 2.3', time: '30 min' },
  ];

  const promotions = [
    {
      title: '🎁 Welcome Bonus',
      desc: '100% Match up to $500',
      code: 'WELCOME100',
    },
    {
      title: '⚽ Sports Special',
      desc: '20% Cashback on losses',
      code: 'SPORTS20',
    },
    {
      title: '🎰 Casino Bonus',
      desc: '50 Free Spins Daily',
      code: 'SPIN50',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-gold/20 to-gold-dark/20 rounded-xl p-8 border border-gold/30 animate-fadeIn">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">
              Welcome back, {user?.name}! 👋
            </h1>
            <p className="text-gray-300">
              Ready to win big today?
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <div className="bg-dark-card px-6 py-4 rounded-lg border border-gold">
              <div className="text-sm text-gray-400 mb-1">Your Balance</div>
              <div className="text-3xl font-bold text-gold">
                ${user?.balance.toFixed(2)}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <Link
            key={index}
            to={feature.link}
            className="bg-dark-card p-6 rounded-xl border border-gold/20 hover:border-gold hover:scale-105 transition-all cursor-pointer animate-fadeIn"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="text-4xl mb-3">{feature.icon}</div>
            <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
            <p className="text-gray-400">{feature.desc}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-dark-card rounded-xl p-6 border border-gold/20">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">🔴 Live Events</h2>
            <Link to="/sports" className="text-gold hover:text-gold-light">
              View All →
            </Link>
          </div>
          <div className="space-y-4">
            {liveEvents.map((event, index) => (
              <div
                key={index}
                className="bg-dark-hover p-4 rounded-lg border border-gold/10 hover:border-gold/30 transition-colors cursor-pointer"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-xs text-gold font-semibold mb-1">
                      {event.sport} • {event.time}
                    </div>
                    <div className="text-white font-semibold">{event.teams}</div>
                    <div className="text-sm text-gray-400 mt-1">Odds: {event.odds}</div>
                  </div>
                  <button className="bg-gold text-dark-bg px-6 py-2 rounded-lg font-bold hover:bg-gold-dark transition-colors">
                    Bet
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-dark-card rounded-xl p-6 border border-gold/20">
          <h2 className="text-2xl font-bold text-white mb-6">🎁 Promotions</h2>
          <div className="space-y-4">
            {promotions.map((promo, index) => (
              <div
                key={index}
                className="bg-dark-hover p-4 rounded-lg border border-gold/10"
              >
                <h3 className="font-bold text-white mb-1">{promo.title}</h3>
                <p className="text-sm text-gray-400 mb-2">{promo.desc}</p>
                <div className="flex items-center justify-between">
                  <code className="text-xs bg-dark-bg px-2 py-1 rounded text-gold">
                    {promo.code}
                  </code>
                  <button className="text-gold text-sm hover:text-gold-light">
                    Claim →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-dark-card rounded-xl p-6 border border-gold/20">
        <h2 className="text-2xl font-bold text-white mb-6">🏆 Quick Stats</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-dark-hover p-4 rounded-lg text-center">
            <div className="text-3xl font-bold text-gold">24</div>
            <div className="text-sm text-gray-400 mt-1">Total Bets</div>
          </div>
          <div className="bg-dark-hover p-4 rounded-lg text-center">
            <div className="text-3xl font-bold text-green-500">67%</div>
            <div className="text-sm text-gray-400 mt-1">Win Rate</div>
          </div>
          <div className="bg-dark-hover p-4 rounded-lg text-center">
            <div className="text-3xl font-bold text-gold">$1,234</div>
            <div className="text-sm text-gray-400 mt-1">Total Won</div>
          </div>
          <div className="bg-dark-hover p-4 rounded-lg text-center">
            <div className="text-3xl font-bold text-gold">$567</div>
            <div className="text-sm text-gray-400 mt-1">Biggest Win</div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-gold/10 to-gold-dark/10 rounded-xl p-8 border border-gold/30 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">
          🎯 Refer Friends & Earn
        </h2>
        <p className="text-gray-300 mb-6">
          Share your referral code and get $50 for each friend who signs up!
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <code className="bg-dark-card px-6 py-3 rounded-lg text-gold font-bold text-lg border border-gold">
            {user?.referralCode}
          </code>
          <button className="bg-gold text-dark-bg px-8 py-3 rounded-lg font-bold hover:bg-gold-dark transition-colors">
            Copy & Share
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
