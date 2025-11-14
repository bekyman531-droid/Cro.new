const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  message?: string;
}

class ApiClient {
  private baseUrl: string;
  private token: string | null;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
    this.token = localStorage.getItem('bingx_token');
  }

  setToken(token: string | null) {
    this.token = token;
    if (token) {
      localStorage.setItem('bingx_token', token);
    } else {
      localStorage.removeItem('bingx_token');
    }
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || data.message || 'Request failed');
    }

    return data;
  }

  async signup(email: string, password: string, name: string, referralCode?: string) {
    const payload: any = { email, password, name };
    if (referralCode) {
      payload.referralCode = referralCode;
    }
    return this.request<{ token: string; user: any }>('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  async login(email: string, password: string) {
    return this.request<{ token: string; user: any }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async getProfile() {
    return this.request<{ user: any }>('/profile', {
      method: 'POST',
    });
  }

  async updateProfile(usdtTonAddress: string) {
    return this.request<{ user: any }>('/profile', {
      method: 'POST',
      body: JSON.stringify({ usdtTonAddress }),
    });
  }

  async getDepositAddress() {
    return this.request<{ address: string; network: string; currency: string }>('/wallet/deposit-address');
  }

  async submitDeposit(txid: string, amount: number) {
    return this.request<{ message: string; deposit: any }>('/deposits', {
      method: 'POST',
      body: JSON.stringify({ txid, amount }),
    });
  }

  async submitWithdrawal(amount: number, usdtTonAddress: string) {
    return this.request<{ message: string; withdrawal: any }>('/withdrawals', {
      method: 'POST',
      body: JSON.stringify({ amount, usdtTonAddress }),
    });
  }

  async getReferralLink() {
    return this.request<{ referralLink: string; referralCode: string }>('/referral-link');
  }

  async getReferralHistory() {
    return this.request<{ referrals: any[] }>('/referral-history');
  }
}

export const apiClient = new ApiClient(API_BASE_URL);
