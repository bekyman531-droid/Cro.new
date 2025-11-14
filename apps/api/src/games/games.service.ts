import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Game, GameType, GameStatus } from './entities/game.entity';
import { GameSession, SessionStatus } from './entities/game-session.entity';
import { User } from '../users/entities/user.entity';
import { WalletService } from '../wallet/wallet.service';

@Injectable()
export class GamesService {
  constructor(
    @InjectRepository(Game)
    private gamesRepository: Repository<Game>,
    @InjectRepository(GameSession)
    private gameSessionsRepository: Repository<GameSession>,
    private walletService: WalletService,
  ) {}

  async createGame(gameData: Partial<Game>): Promise<Game> {
    const game = this.gamesRepository.create(gameData);
    return this.gamesRepository.save(game);
  }

  async findAllGames(status?: GameStatus): Promise<Game[]> {
    const queryBuilder = this.gamesRepository.createQueryBuilder('game');
    
    if (status) {
      queryBuilder.where('game.status = :status', { status });
    }
    
    return queryBuilder.orderBy('game.name', 'ASC').getMany();
  }

  async findGameById(id: string): Promise<Game> {
    return this.gamesRepository.findOne({
      where: { id },
      relations: ['sessions'],
    });
  }

  async findGameByType(type: GameType): Promise<Game> {
    return this.gamesRepository.findOne({
      where: { type, status: GameStatus.ACTIVE },
    });
  }

  async updateGame(id: string, updateData: Partial<Game>): Promise<Game> {
    await this.gamesRepository.update(id, updateData);
    return this.findGameById(id);
  }

  async deleteGame(id: string): Promise<void> {
    await this.gamesRepository.delete(id);
  }

  async createGameSession(
    userId: string,
    gameId: string,
    betAmount: number,
    betDetails?: Record<string, any>,
  ): Promise<GameSession> {
    const game = await this.findGameById(gameId);
    if (!game) {
      throw new NotFoundException('Game not found');
    }

    if (game.status !== GameStatus.ACTIVE) {
      throw new BadRequestException('Game is not active');
    }

    if (betAmount < game.minBet || betAmount > game.maxBet) {
      throw new BadRequestException(`Bet amount must be between ${game.minBet} and ${game.maxBet}`);
    }

    // Check user balance
    const walletBalance = await this.walletService.getBalance(userId);
    if (walletBalance.balance < betAmount) {
      throw new BadRequestException('Insufficient balance');
    }

    // Deduct bet amount from wallet
    await this.walletService.updateBalance(userId, betAmount, 'bet', `Bet on ${game.name}`);

    // Create game session
    const session = this.gameSessionsRepository.create({
      userId,
      gameId,
      betAmount,
      balance: walletBalance.balance - betAmount,
      betDetails,
      startedAt: new Date(),
      status: SessionStatus.ACTIVE,
    });

    return this.gameSessionsRepository.save(session);
  }

  async completeGameSession(
    sessionId: string,
    result: Record<string, any>,
    winAmount: number,
    multiplier: number = 1,
  ): Promise<GameSession> {
    const session = await this.gameSessionsRepository.findOne({
      where: { id: sessionId },
      relations: ['game', 'user'],
    });

    if (!session) {
      throw new NotFoundException('Game session not found');
    }

    if (session.status !== SessionStatus.ACTIVE) {
      throw new BadRequestException('Session is already completed');
    }

    const netResult = winAmount - session.betAmount;
    const completedAt = new Date();
    const duration = (completedAt.getTime() - session.startedAt.getTime()) / 1000;

    // Update session
    await this.gameSessionsRepository.update(sessionId, {
      status: SessionStatus.COMPLETED,
      winAmount,
      netResult,
      multiplier,
      result,
      completedAt,
      duration,
    });

    // Update user balance if they won
    if (winAmount > 0) {
      await this.walletService.updateBalance(
        session.userId,
        winAmount,
        'win',
        `Win from ${session.game.name}`,
      );
    }

    // Update game statistics
    await this.updateGameStats(session.gameId, session.betAmount, winAmount);

    return this.gameSessionsRepository.findOne({
      where: { id: sessionId },
      relations: ['game', 'user'],
    });
  }

  async getUserGameSessions(
    userId: string,
    page = 1,
    limit = 10,
    filters?: {
      gameId?: string;
      status?: SessionStatus;
      startDate?: Date;
      endDate?: Date;
    },
  ): Promise<{ sessions: GameSession[]; total: number }> {
    const queryBuilder = this.gameSessionsRepository
      .createQueryBuilder('session')
      .leftJoinAndSelect('session.game', 'game')
      .where('session.userId = :userId', { userId })
      .orderBy('session.createdAt', 'DESC');

    if (filters?.gameId) {
      queryBuilder.andWhere('session.gameId = :gameId', { gameId: filters.gameId });
    }

    if (filters?.status) {
      queryBuilder.andWhere('session.status = :status', { status: filters.status });
    }

    if (filters?.startDate) {
      queryBuilder.andWhere('session.createdAt >= :startDate', { startDate: filters.startDate });
    }

    if (filters?.endDate) {
      queryBuilder.andWhere('session.createdAt <= :endDate', { endDate: filters.endDate });
    }

    const [sessions, total] = await queryBuilder
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return { sessions, total };
  }

  async getGameStats(gameId?: string): Promise<any> {
    const queryBuilder = this.gameSessionsRepository
      .createQueryBuilder('session')
      .leftJoin('session.game', 'game')
      .select('game.name', 'gameName')
      .addSelect('game.type', 'gameType')
      .addSelect('COUNT(*)', 'totalSessions')
      .addSelect('SUM(session.betAmount)', 'totalBet')
      .addSelect('SUM(session.winAmount)', 'totalWin')
      .addSelect('SUM(session.netResult)', 'totalNetResult')
      .addSelect('AVG(session.multiplier)', 'avgMultiplier');

    if (gameId) {
      queryBuilder.where('session.gameId = :gameId', { gameId });
    }

    queryBuilder.groupBy('game.id, game.name, game.type');

    const stats = await queryBuilder.getRawMany();

    return stats.map(stat => ({
      gameName: stat.gameName,
      gameType: stat.gameType,
      totalSessions: parseInt(stat.totalSessions),
      totalBet: parseFloat(stat.totalBet) || 0,
      totalWin: parseFloat(stat.totalWin) || 0,
      totalNetResult: parseFloat(stat.totalNetResult) || 0,
      avgMultiplier: parseFloat(stat.avgMultiplier) || 0,
      houseEdge: stat.totalBet > 0 ? ((stat.totalBet - stat.totalWin) / stat.totalBet) * 100 : 0,
    }));
  }

  async getUserGameStats(userId: string): Promise<any> {
    const stats = await this.gameSessionsRepository
      .createQueryBuilder('session')
      .leftJoin('session.game', 'game')
      .select('game.name', 'gameName')
      .addSelect('game.type', 'gameType')
      .addSelect('COUNT(*)', 'totalSessions')
      .addSelect('SUM(session.betAmount)', 'totalBet')
      .addSelect('SUM(session.winAmount)', 'totalWin')
      .addSelect('SUM(session.netResult)', 'totalNetResult')
      .addSelect('MAX(session.winAmount)', 'biggestWin')
      .where('session.userId = :userId', { userId })
      .groupBy('game.id, game.name, game.type')
      .getRawMany();

    const totalStats = await this.gameSessionsRepository
      .createQueryBuilder('session')
      .select('COUNT(*)', 'totalSessions')
      .addSelect('SUM(session.betAmount)', 'totalBet')
      .addSelect('SUM(session.winAmount)', 'totalWin')
      .addSelect('SUM(session.netResult)', 'totalNetResult')
      .addSelect('MAX(session.winAmount)', 'biggestWin')
      .where('session.userId = :userId', { userId })
      .getRawOne();

    return {
      byGame: stats.map(stat => ({
        gameName: stat.gameName,
        gameType: stat.gameType,
        totalSessions: parseInt(stat.totalSessions),
        totalBet: parseFloat(stat.totalBet) || 0,
        totalWin: parseFloat(stat.totalWin) || 0,
        totalNetResult: parseFloat(stat.totalNetResult) || 0,
        biggestWin: parseFloat(stat.biggestWin) || 0,
      })),
      total: {
        totalSessions: parseInt(totalStats.totalSessions),
        totalBet: parseFloat(totalStats.totalBet) || 0,
        totalWin: parseFloat(totalStats.totalWin) || 0,
        totalNetResult: parseFloat(totalStats.totalNetResult) || 0,
        biggestWin: parseFloat(totalStats.biggestWin) || 0,
        roi: totalStats.totalBet > 0 ? ((totalStats.totalWin - totalStats.totalBet) / totalStats.totalBet) * 100 : 0,
      },
    };
  }

  private async updateGameStats(gameId: string, betAmount: number, winAmount: number): Promise<void> {
    await this.gamesRepository.increment({ id: gameId }, 'totalPlays', 1);
    await this.gamesRepository.increment({ id: gameId }, 'totalWagered', betAmount);
    await this.gamesRepository.increment({ id: gameId }, 'totalWon', winAmount);
    await this.gamesRepository.increment({ id: gameId }, 'totalLost', Math.max(0, betAmount - winAmount));

    // Update RTP
    const game = await this.findGameById(gameId);
    if (game && game.totalWagered > 0) {
      const rtp = (game.totalWon / game.totalWagered) * 100;
      await this.gamesRepository.update(gameId, { rtp });
    }
  }

  // Game-specific methods
  async playSlots(userId: string, betAmount: number, lines: number): Promise<any> {
    const game = await this.findGameByType(GameType.SLOTS);
    const session = await this.createGameSession(userId, game.id, betAmount, { lines });

    // Generate random slot result
    const symbols = ['🍒', '🍋', '🍊', '🍇', '💎', '7️⃣'];
    const reels = [];
    let winAmount = 0;
    let multiplier = 1;

    for (let i = 0; i < 3; i++) {
      const reel = [];
      for (let j = 0; j < 3; j++) {
        reel.push(symbols[Math.floor(Math.random() * symbols.length)]);
      }
      reels.push(reel);
    }

    // Check for wins (simplified logic)
    const middleRow = [reels[0][1], reels[1][1], reels[2][1]];
    if (middleRow[0] === middleRow[1] && middleRow[1] === middleRow[2]) {
      if (middleRow[0] === '7️⃣') {
        multiplier = 10;
      } else if (middleRow[0] === '💎') {
        multiplier = 5;
      } else {
        multiplier = 2;
      }
      winAmount = betAmount * multiplier;
    }

    return this.completeGameSession(session.id, { reels, middleRow }, winAmount, multiplier);
  }

  async playRoulette(userId: string, betAmount: number, betType: string, betValue: string): Promise<any> {
    const game = await this.findGameByType(GameType.ROULETTE);
    const session = await this.createGameSession(userId, game.id, betAmount, { betType, betValue });

    // Generate random roulette result
    const number = Math.floor(Math.random() * 37); // 0-36
    const color = number === 0 ? 'green' : (number % 2 === 0 ? 'red' : 'black');
    const isEven = number !== 0 && number % 2 === 0;
    const isOdd = number !== 0 && number % 2 === 1;
    const isLow = number >= 1 && number <= 18;
    const isHigh = number >= 19 && number <= 36;

    let winAmount = 0;
    let multiplier = 1;

    // Check win conditions
    if (betType === 'number' && parseInt(betValue) === number) {
      multiplier = 35;
      winAmount = betAmount * multiplier;
    } else if (betType === 'color' && betValue === color) {
      multiplier = 2;
      winAmount = betAmount * multiplier;
    } else if (betType === 'even' && isEven) {
      multiplier = 2;
      winAmount = betAmount * multiplier;
    } else if (betType === 'odd' && isOdd) {
      multiplier = 2;
      winAmount = betAmount * multiplier;
    } else if (betType === 'low' && isLow) {
      multiplier = 2;
      winAmount = betAmount * multiplier;
    } else if (betType === 'high' && isHigh) {
      multiplier = 2;
      winAmount = betAmount * multiplier;
    }

    return this.completeGameSession(session.id, { number, color, betType, betValue }, winAmount, multiplier);
  }

  async playCrash(userId: string, betAmount: number, cashoutMultiplier: number): Promise<any> {
    const game = await this.findGameByType(GameType.CRASH);
    const session = await this.createGameSession(userId, game.id, betAmount, { cashoutMultiplier });

    // Generate crash point
    const crashPoint = 1 + Math.random() * 9.99; // 1.00 to 10.99

    let winAmount = 0;
    let actualMultiplier = 1;

    if (cashoutMultiplier <= crashPoint) {
      actualMultiplier = cashoutMultiplier;
      winAmount = betAmount * actualMultiplier;
    } else {
      actualMultiplier = crashPoint;
    }

    return this.completeGameSession(session.id, { crashPoint, cashoutMultiplier }, winAmount, actualMultiplier);
  }

  async playCoinToss(userId: string, betAmount: number, choice: 'heads' | 'tails'): Promise<any> {
    const game = await this.findGameByType(GameType.COIN_TOSS);
    const session = await this.createGameSession(userId, game.id, betAmount, { choice });

    const result = Math.random() < 0.5 ? 'heads' : 'tails';
    const win = result === choice;
    const winAmount = win ? betAmount * 2 : 0;
    const multiplier = win ? 2 : 1;

    return this.completeGameSession(session.id, { result, choice }, winAmount, multiplier);
  }

  async playDice(userId: string, betAmount: number, prediction: 'over' | 'under', value: number): Promise<any> {
    const game = await this.findGameByType(GameType.DICE);
    const session = await this.createGameSession(userId, game.id, betAmount, { prediction, value });

    const roll = Math.floor(Math.random() * 100) + 1; // 1-100
    let win = false;

    if (prediction === 'over' && roll > value) {
      win = true;
    } else if (prediction === 'under' && roll < value) {
      win = true;
    }

    const winAmount = win ? betAmount * 2 : 0;
    const multiplier = win ? 2 : 1;

    return this.completeGameSession(session.id, { roll, prediction, value }, winAmount, multiplier);
  }
}
