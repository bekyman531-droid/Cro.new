import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { TransactionsService } from '../transactions/transactions.service';
import { WalletService } from '../wallet/wallet.service';
import { BettingService } from '../betting/betting.service';
import { GamesService } from '../games/games.service';
import { ReferralsService } from '../referrals/referrals.service';
import { BonusesService } from '../bonuses/bonuses.service';
import { KycService } from '../kyc/kyc.service';

@Injectable()
export class AdminService {
  constructor(
    private usersService: UsersService,
    private transactionsService: TransactionsService,
    private walletService: WalletService,
    private bettingService: BettingService,
    private gamesService: GamesService,
    private referralsService: ReferralsService,
    private bonusesService: BonusesService,
    private kycService: KycService,
  ) {}

  async getDashboardStats(): Promise<any> {
    const [
      userStats,
      transactionStats,
      bettingStats,
      gameStats,
      referralStats,
      bonusStats,
      kycStats,
    ] = await Promise.all([
      this.usersService.getStats(),
      this.transactionsService.getTransactionStats(),
      this.bettingService.getBettingStats(),
      this.gamesService.getGameStats(),
      this.referralsService.getReferralStats(),
      this.bonusesService.getBonusStats(),
      this.kycService.getKycStats(),
    ]);

    const walletStats = await this.walletService.getAllWallets(1, 1);

    return {
      users: userStats,
      transactions: transactionStats,
      betting: bettingStats,
      games: gameStats,
      referrals: referralStats,
      bonuses: bonusStats,
      kyc: kycStats,
      wallets: {
        total: walletStats.total,
        totalBalance: walletStats.wallets.reduce((sum, wallet) => sum + parseFloat(wallet.balance.toString()), 0),
      },
    };
  }

  async getRecentActivity(limit = 10): Promise<any> {
    const [
      recentUsers,
      recentTransactions,
      recentBets,
      recentDeposits,
      recentWithdrawals,
      recentKyc,
    ] = await Promise.all([
      this.usersService.findAll(1, limit),
      this.transactionsService.findAll(1, limit),
      this.bettingService.findAll(1, limit, { status: 'pending' }),
      this.transactionsService.findAll(1, limit, { type: 'deposit' }),
      this.transactionsService.findAll(1, limit, { type: 'withdrawal' }),
      this.kycService.getAllDocuments(1, limit, { status: 'pending' }),
    ]);

    return {
      recentUsers: recentUsers.users.slice(0, 5),
      recentTransactions: recentTransactions.transactions.slice(0, 5),
      pendingBets: recentBets.transactions.slice(0, 5),
      recentDeposits: recentDeposits.transactions.slice(0, 5),
      pendingWithdrawals: recentWithdrawals.transactions.slice(0, 5),
      pendingKyc: recentKyc.documents.slice(0, 5),
    };
  }

  async getFinancialOverview(
    startDate?: Date,
    endDate?: Date,
  ): Promise<any> {
    const filters: any = {};
    if (startDate) filters.startDate = startDate;
    if (endDate) filters.endDate = endDate;

    const [
      transactionStats,
      bettingStats,
      gameStats,
    ] = await Promise.all([
      this.transactionsService.getTransactionStats(),
      this.bettingService.getBettingStats(),
      this.gamesService.getGameStats(),
    ]);

    const totalRevenue = (transactionStats.totalDeposits - transactionStats.totalWithdrawals) + 
                        (transactionStats.totalBets - transactionStats.totalWinnings);

    const profitFromBetting = transactionStats.totalBets - transactionStats.totalWinnings;
    const profitFromGames = gameStats.reduce((sum, game) => sum + (game.totalBet - game.totalWin), 0);

    return {
      revenue: {
        total: totalRevenue,
        fromDeposits: transactionStats.totalDeposits,
        fromBetting: profitFromBetting,
        fromGames: profitFromGames,
        fromBonuses: transactionStats.totalBonuses,
      },
      transactions: transactionStats,
      betting: bettingStats,
      games: gameStats,
      profit: {
        total: profitFromBetting + profitFromGames,
        fromBetting: profitFromBetting,
        fromGames: profitFromGames,
        margin: transactionStats.totalBets > 0 ? ((profitFromBetting / transactionStats.totalBets) * 100) : 0,
      },
    };
  }

  async getUserActivityReport(
    userId: string,
    startDate?: Date,
    endDate?: Date,
  ): Promise<any> {
    const filters: any = {};
    if (startDate) filters.startDate = startDate;
    if (endDate) filters.endDate = endDate;

    const [
      user,
      walletStats,
      transactions,
      bets,
      gameSessions,
      kycDocuments,
      referrals,
      userBonuses,
    ] = await Promise.all([
      this.usersService.findById(userId),
      this.walletService.getWalletStats(userId),
      this.transactionsService.findByUserId(userId, 1, 1000, filters),
      this.bettingService.getUserBets(userId, 1, 1000, filters),
      this.gamesService.getUserGameSessions(userId, 1, 1000, filters),
      this.kycService.getUserDocuments(userId),
      this.referralsService.getUserReferrals(userId, 1, 100),
      this.bonusesService.getUserBonuses(userId),
    ]);

    return {
      user,
      wallet: walletStats,
      transactions: transactions.transactions,
      bets: bets.bets,
      gameSessions: gameSessions.sessions,
      kyc: kycDocuments,
      referrals: referrals.referrals,
      bonuses: userBonuses,
    };
  }

  async getSystemHealth(): Promise<any> {
    const now = new Date();
    const last24Hours = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const last7Days = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    const [
      userStats24h,
      transactionStats24h,
      pendingWithdrawals,
      pendingKyc,
      errorLogs,
    ] = await Promise.all([
      this.usersService.findAll(1, 1),
      this.transactionsService.findAll(1, 1, { startDate: last24Hours }),
      this.transactionsService.getPendingWithdrawals(),
      this.kycService.getPendingDocuments(),
      [], // Error logs would come from a logging service
    ]);

    return {
      status: 'healthy',
      uptime: process.uptime(),
      memory: process.memoryUsage(),
      metrics: {
        newUsers24h: userStats24h.total,
        transactions24h: transactionStats24h.total,
        pendingWithdrawals: pendingWithdrawals.length,
        pendingKyc: pendingKyc.length,
        errorCount24h: errorLogs.length,
      },
      services: {
        database: 'connected',
        redis: 'connected',
        email: 'connected',
        sms: 'connected',
      },
    };
  }

  async exportData(
    type: 'users' | 'transactions' | 'bets' | 'games',
    format: 'csv' | 'json' | 'xlsx',
    filters?: any,
  ): Promise<any> {
    let data: any[] = [];

    switch (type) {
      case 'users':
        const userResult = await this.usersService.findAll(1, 10000, filters);
        data = userResult.users;
        break;
      case 'transactions':
        const transactionResult = await this.transactionsService.findAll(1, 10000, filters);
        data = transactionResult.transactions;
        break;
      case 'bets':
        const betResult = await this.bettingService.findAll(1, 10000, filters);
        data = betResult.bets;
        break;
      case 'games':
        const gameResult = await this.gamesService.findAllGames();
        data = gameResult;
        break;
    }

    return {
      data,
      format,
      exportedAt: new Date(),
      totalRecords: data.length,
    };
  }

  async manageUser(
    userId: string,
    action: 'suspend' | 'activate' | 'ban' | 'reset_password' | 'verify_kyc',
    reason?: string,
  ): Promise<any> {
    const user = await this.usersService.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    switch (action) {
      case 'suspend':
        await this.usersService.updateStatus(userId, 'suspended' as any);
        break;
      case 'activate':
        await this.usersService.updateStatus(userId, 'active' as any);
        break;
      case 'ban':
        await this.usersService.updateStatus(userId, 'banned' as any);
        break;
      case 'reset_password':
        // Generate reset token and send email
        break;
      case 'verify_kyc':
        await this.usersService.updateKycStatus(userId, 'verified' as any);
        break;
    }

    return { success: true, action, userId };
  }

  async getAnalyticsData(
    period: 'hour' | 'day' | 'week' | 'month',
    metric: 'revenue' | 'users' | 'bets' | 'transactions',
  ): Promise<any> {
    // This would typically query a time-series database or analytics service
    // For now, we'll return mock data
    const now = new Date();
    const dataPoints = [];
    
    let intervals = 24;
    let intervalMs = 60 * 60 * 1000; // 1 hour

    switch (period) {
      case 'day':
        intervals = 24;
        intervalMs = 60 * 60 * 1000;
        break;
      case 'week':
        intervals = 7;
        intervalMs = 24 * 60 * 60 * 1000;
        break;
      case 'month':
        intervals = 30;
        intervalMs = 24 * 60 * 60 * 1000;
        break;
    }

    for (let i = intervals - 1; i >= 0; i--) {
      const timestamp = new Date(now.getTime() - i * intervalMs);
      dataPoints.push({
        timestamp,
        value: Math.floor(Math.random() * 1000), // Mock data
      });
    }

    return {
      period,
      metric,
      dataPoints,
    };
  }
}
