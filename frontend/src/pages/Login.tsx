import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const navigate = useNavigate();
  const { login, loginWithPhone, loginWithSocial } = useAuth();

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, password);
    navigate('/');
  };

  const handlePhoneLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    await loginWithPhone(phone, otp);
    navigate('/');
  };

  const handleSocialLogin = async (provider: string) => {
    await loginWithSocial(provider);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-dark-bg flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gold mb-2">BetGold</h1>
          <p className="text-gray-400">Welcome back! Please login to your account</p>
        </div>

        <div className="bg-dark-card p-8 rounded-xl border border-gold/20 animate-fadeIn">
          <div className="flex space-x-4 mb-6">
            <button
              onClick={() => setLoginMethod('email')}
              className={`flex-1 py-2 rounded-lg transition-colors ${
                loginMethod === 'email'
                  ? 'bg-gold text-dark-bg font-semibold'
                  : 'bg-dark-hover text-gray-300'
              }`}
            >
              📧 Email
            </button>
            <button
              onClick={() => setLoginMethod('phone')}
              className={`flex-1 py-2 rounded-lg transition-colors ${
                loginMethod === 'phone'
                  ? 'bg-gold text-dark-bg font-semibold'
                  : 'bg-dark-hover text-gray-300'
              }`}
            >
              📱 Phone
            </button>
          </div>

          {loginMethod === 'email' ? (
            <form onSubmit={handleEmailLogin} className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold"
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold"
                  placeholder="Enter your password"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gold text-dark-bg font-bold py-3 rounded-lg hover:bg-gold-dark transition-colors"
              >
                Login
              </button>
            </form>
          ) : (
            <form onSubmit={handlePhoneLogin} className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold"
                  placeholder="+1234567890"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">OTP</label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full px-4 py-3 bg-dark-hover border border-gold/20 rounded-lg text-white focus:outline-none focus:border-gold"
                  placeholder="Enter OTP"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gold text-dark-bg font-bold py-3 rounded-lg hover:bg-gold-dark transition-colors"
              >
                Verify & Login
              </button>
            </form>
          )}

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gold/20"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-dark-card text-gray-400">Or continue with</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              <button
                onClick={() => handleSocialLogin('google')}
                className="py-3 px-4 bg-dark-hover hover:bg-dark-hover/80 border border-gold/20 rounded-lg transition-colors"
              >
                <span className="text-2xl">🔴</span>
              </button>
              <button
                onClick={() => handleSocialLogin('facebook')}
                className="py-3 px-4 bg-dark-hover hover:bg-dark-hover/80 border border-gold/20 rounded-lg transition-colors"
              >
                <span className="text-2xl">📘</span>
              </button>
              <button
                onClick={() => handleSocialLogin('twitter')}
                className="py-3 px-4 bg-dark-hover hover:bg-dark-hover/80 border border-gold/20 rounded-lg transition-colors"
              >
                <span className="text-2xl">🐦</span>
              </button>
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="text-gray-400">
              Don't have an account?{' '}
              <Link to="/register" className="text-gold hover:underline font-semibold">
                Register here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
