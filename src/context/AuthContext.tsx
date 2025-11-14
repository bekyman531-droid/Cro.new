import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginWithPhone: (phone: string, otp: string) => Promise<void>;
  loginWithSocial: (provider: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  updateBalance: (amount: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, _password: string) => {
    const isAdmin = email.toLowerCase() === 'admin@betgold.com';
    const mockUser: User = {
      id: '1',
      email,
      name: isAdmin ? 'Admin User' : 'Demo User',
      balance: isAdmin ? 10000 : 1000,
      currency: 'USD',
      kycStatus: isAdmin ? 'approved' : 'pending',
      referralCode: isAdmin ? 'ADMIN000' : 'DEMO123',
      role: isAdmin ? 'admin' : 'user',
    };
    setUser(mockUser);
    localStorage.setItem('user', JSON.stringify(mockUser));
  };

  const loginWithPhone = async (phone: string, _otp: string) => {
    const mockUser: User = {
      id: '2',
      email: '',
      phone,
      name: 'Phone User',
      balance: 500,
      currency: 'USD',
      kycStatus: 'pending',
      referralCode: 'PHONE456',
      role: 'user',
    };
    setUser(mockUser);
    localStorage.setItem('user', JSON.stringify(mockUser));
  };

  const loginWithSocial = async (provider: string) => {
    const mockUser: User = {
      id: '3',
      email: `user@${provider}.com`,
      name: `${provider} User`,
      balance: 750,
      currency: 'USD',
      kycStatus: 'approved',
      referralCode: 'SOCIAL789',
      role: 'user',
    };
    setUser(mockUser);
    localStorage.setItem('user', JSON.stringify(mockUser));
  };

  const register = async (email: string, _password: string, name: string) => {
    const mockUser: User = {
      id: Date.now().toString(),
      email,
      name,
      balance: 100,
      currency: 'USD',
      kycStatus: 'pending',
      referralCode: Math.random().toString(36).substring(7).toUpperCase(),
      role: 'user',
    };
    setUser(mockUser);
    localStorage.setItem('user', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const updateBalance = (amount: number) => {
    if (user) {
      const updatedUser = { ...user, balance: user.balance + amount };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        loginWithPhone,
        loginWithSocial,
        register,
        logout,
        updateBalance,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
