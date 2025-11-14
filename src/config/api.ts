// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_URL || '/.netlify/functions';

// TON Wallet Configuration
export const TON_CONFIG = {
  walletAddress: import.meta.env.VITE_TON_WALLET_ADDRESS || '',
  network: import.meta.env.VITE_TON_NETWORK || 'testnet',
  apiKey: import.meta.env.VITE_TON_API_KEY || '',
};

// App Configuration
export const APP_CONFIG = {
  name: import.meta.env.VITE_APP_NAME || 'BetGold',
  url: import.meta.env.VITE_APP_URL || window.location.origin,
};

// API Endpoints
export const API_ENDPOINTS = {
  auth: {
    login: `${API_BASE_URL}/auth/login`,
    loginPhone: `${API_BASE_URL}/auth/login/phone`,
    loginSocial: `${API_BASE_URL}/auth/login/social`,
    register: `${API_BASE_URL}/auth/register`,
  },
  wallet: {
    deposit: `${API_BASE_URL}/wallet/deposit`,
    withdraw: `${API_BASE_URL}/wallet/withdraw`,
    transactions: (userId: string) => `${API_BASE_URL}/wallet/transactions/${userId}`,
  },
  health: `${API_BASE_URL}/health`,
};
