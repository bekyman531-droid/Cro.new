import { ReactNode, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { path: '/', label: 'Home', icon: '🏠' },
    { path: '/sports', label: 'Sports', icon: '⚽' },
    { path: '/casino', label: 'Casino', icon: '🎰' },
    { path: '/mini-games', label: 'Mini Games', icon: '🎮' },
    { path: '/wallet', label: 'Wallet', icon: '💰' },
  ];

  const isActive = (path: string) => location.pathname === path;

  if (!isAuthenticated && location.pathname !== '/login' && location.pathname !== '/register') {
    return <div>{children}</div>;
  }

  return (
    <div className="min-h-screen bg-dark-bg">
      <nav className="bg-dark-card border-b border-gold/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link to="/" className="text-2xl font-bold text-gold">
                BetGold
              </Link>
            </div>

            <div className="hidden md:flex space-x-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    isActive(item.path)
                      ? 'bg-gold text-dark-bg font-semibold'
                      : 'text-gray-300 hover:bg-dark-hover hover:text-gold'
                  }`}
                >
                  <span className="mr-2">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="flex items-center space-x-4">
              {isAuthenticated && user && (
                <>
                  <div className="hidden md:flex items-center space-x-4">
                    <div className="bg-dark-hover px-4 py-2 rounded-lg">
                      <span className="text-gold font-bold">
                        ${user.balance.toFixed(2)}
                      </span>
                    </div>
                    <Link
                      to="/notifications"
                      className="relative p-2 text-gray-300 hover:text-gold"
                    >
                      <span className="text-xl">🔔</span>
                      <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        3
                      </span>
                    </Link>
                    <Link to="/profile" className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center text-dark-bg font-bold">
                        {user.name[0]}
                      </div>
                    </Link>
                    {user.role === 'admin' && (
                      <Link
                        to="/admin"
                        className="px-4 py-2 bg-gold text-dark-bg rounded-lg hover:bg-gold-dark transition-colors font-semibold"
                      >
                        Admin
                      </Link>
                    )}
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="md:hidden text-gold"
                  >
                    <span className="text-2xl">☰</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-dark-card border-t border-gold/20">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-md text-base font-medium ${
                    isActive(item.path)
                      ? 'bg-gold text-dark-bg'
                      : 'text-gray-300 hover:bg-dark-hover hover:text-gold'
                  }`}
                >
                  <span className="mr-2">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
              {user && (
                <>
                  <Link
                    to="/notifications"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-dark-hover hover:text-gold"
                  >
                    🔔 Notifications
                  </Link>
                  <Link
                    to="/profile"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-dark-hover hover:text-gold"
                  >
                    👤 Profile
                  </Link>
                  <Link
                    to="/support"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-dark-hover hover:text-gold"
                  >
                    💬 Support
                  </Link>
                  {user.role === 'admin' && (
                    <Link
                      to="/admin"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-3 py-2 rounded-md text-base font-medium bg-gold text-dark-bg"
                    >
                      🛡️ Admin Dashboard
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-400 hover:bg-dark-hover"
                  >
                    🚪 Logout
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      <footer className="bg-dark-card border-t border-gold/20 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-gold font-bold text-lg mb-4">BetGold</h3>
              <p className="text-gray-400 text-sm">
                Premium betting platform with the best odds and fastest payouts.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link to="/sports" className="hover:text-gold">Sports Betting</Link></li>
                <li><Link to="/casino" className="hover:text-gold">Casino</Link></li>
                <li><Link to="/mini-games" className="hover:text-gold">Mini Games</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link to="/support" className="hover:text-gold">Help Center</Link></li>
                <li><Link to="/support" className="hover:text-gold">Live Chat</Link></li>
                <li><a href="#" className="hover:text-gold">Terms & Conditions</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4 text-2xl">
                <a href="#" className="text-gray-400 hover:text-gold">📘</a>
                <a href="#" className="text-gray-400 hover:text-gold">🐦</a>
                <a href="#" className="text-gray-400 hover:text-gold">📷</a>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gold/20 text-center text-gray-400 text-sm">
            © 2024 BetGold. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
