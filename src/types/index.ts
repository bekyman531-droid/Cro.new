export interface User {
  id: string;
  email: string;
  phone?: string;
  name: string;
  balance: number;
  currency: string;
  kycStatus: 'pending' | 'approved' | 'rejected';
  avatar?: string;
  referralCode: string;
  role: 'user' | 'admin';
}

export interface Bet {
  id: string;
  userId: string;
  type: 'sports' | 'casino' | 'minigame';
  game: string;
  amount: number;
  odds?: number;
  status: 'pending' | 'won' | 'lost' | 'cancelled';
  result?: number;
  timestamp: Date;
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'deposit' | 'withdrawal';
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  method: string;
  timestamp: Date;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  timestamp: Date;
}

export interface SportEvent {
  id: string;
  sport: string;
  league: string;
  homeTeam: string;
  awayTeam: string;
  homeOdds: number;
  drawOdds?: number;
  awayOdds: number;
  startTime: Date;
  live: boolean;
}

export interface BetSlipItem {
  eventId: string;
  selection: string;
  odds: number;
  stake: number;
}
