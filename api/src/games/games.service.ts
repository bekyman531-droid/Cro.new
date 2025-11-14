import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Game } from '../entities/game.entity';
import { BettingHistory } from '../entities/betting-history.entity';
import { CreateGameDto, UpdateGameDto } from '../dtos/game.dto';
import { WalletsService } from '../wallets/wallets.service';
import { UsersService } from '../users/users.service';
import { CommonUtils } from '../common/utils/common.utils';

@Injectable()
export class GamesService {
  constructor(
    @InjectRepository(Game)
    private gamesRepository: Repository<Game>,
    @InjectRepository(BettingHistory)
    private bettingHistoryRepository: Repository<BettingHistory>,
    private walletsService: WalletsService,
    private usersService: UsersService,
  ) {}

  async createGame(createGameDto: CreateGameDto): Promise<Game> {
    const game = this.gamesRepository.create(createGameDto);
    return this.gamesRepository.save(game);
  }

  async getGameById(id: string): Promise<Game> {
    const game = await this.gamesRepository.findOne({
      where: { id },
    });

    if (!game) {
      throw new NotFoundException('Game not found');
    }

    return game;
  }

  async getAllGames(
    category?: string,
    limit: number = 20,
    offset: number = 0,
  ): Promise<{ data: Game[]; total: number }> {
    const query = this.gamesRepository.createQueryBuilder('game');

    if (category) {
      query.where('game.category = :category', { category });
    }

    query.andWhere('game.isActive = :isActive', { isActive: true });

    const [games, total] = await query
      .orderBy('game.createdAt', 'DESC')
      .take(limit)
      .skip(offset)
      .getManyAndCount();

    return { data: games, total };
  }

  async updateGame(id: string, updateGameDto: UpdateGameDto): Promise<Game> {
    const game = await this.getGameById(id);
    Object.assign(game, updateGameDto);
    return this.gamesRepository.save(game);
  }

  async placeBet(userId: string, gameId: string, betAmount: number): Promise<BettingHistory> {
    const game = await this.getGameById(gameId);

    // Validate bet amount
    if (betAmount < game.minBet) {
      throw new BadRequestException(`Minimum bet amount is ${game.minBet}`);
    }

    if (game.maxBet && betAmount > game.maxBet) {
      throw new BadRequestException(`Maximum bet amount is ${game.maxBet}`);
    }

    // Process bet - deduct from wallet
    await this.walletsService.processBet(userId, betAmount);

    // Create betting history record
    const bettingHistory = this.bettingHistoryRepository.create({
      userId,
      gameId,
      betAmount,
      result: 'pending',
    });

    return this.bettingHistoryRepository.save(bettingHistory);
  }

  async processBetResult(
    bettingHistoryId: string,
    won: boolean,
    multiplier: number = 0,
  ): Promise<BettingHistory> {
    const bettingHistory = await this.bettingHistoryRepository.findOne({
      where: { id: bettingHistoryId },
      relations: ['game'],
    });

    if (!bettingHistory) {
      throw new NotFoundException('Betting history not found');
    }

    if (bettingHistory.result !== 'pending') {
      throw new BadRequestException('Bet result already processed');
    }

    const game = bettingHistory.game;

    if (won) {
      // Calculate payout
      const payout = CommonUtils.calculatePayout(bettingHistory.betAmount, multiplier, game.houseEdge);
      bettingHistory.payout = payout;
      bettingHistory.multiplier = multiplier;
      bettingHistory.result = 'won';
      bettingHistory.winAmount = payout;

      // Add winnings to wallet
      await this.walletsService.processWin(bettingHistory.userId, payout);

      // Update user experience
      const experience = CommonUtils.calculateExperience(bettingHistory.betAmount);
      await this.usersService.updateLevel(bettingHistory.userId, experience);

      // Update game stats
      game.totalPlays += 1;
      game.totalBetAmount += bettingHistory.betAmount;
      game.totalPayoutAmount += payout;
    } else {
      bettingHistory.result = 'lost';
      bettingHistory.payout = 0;

      // Update user experience (smaller amount for losses)
      const experience = Math.floor(CommonUtils.calculateExperience(bettingHistory.betAmount) / 2);
      await this.usersService.updateLevel(bettingHistory.userId, experience);

      // Update game stats
      game.totalPlays += 1;
      game.totalBetAmount += bettingHistory.betAmount;
    }

    await this.gamesRepository.save(game);
    return this.bettingHistoryRepository.save(bettingHistory);
  }

  async getBettingHistory(
    userId: string,
    gameId?: string,
    limit: number = 20,
    offset: number = 0,
  ): Promise<{ data: BettingHistory[]; total: number }> {
    const query = this.bettingHistoryRepository
      .createQueryBuilder('bettingHistory')
      .where('bettingHistory.userId = :userId', { userId });

    if (gameId) {
      query.andWhere('bettingHistory.gameId = :gameId', { gameId });
    }

    const [bettingHistories, total] = await query
      .orderBy('bettingHistory.createdAt', 'DESC')
      .take(limit)
      .skip(offset)
      .getManyAndCount();

    return { data: bettingHistories, total };
  }

  async getGameStatistics(gameId: string) {
    const game = await this.getGameById(gameId);

    const bettingHistories = await this.bettingHistoryRepository.find({
      where: { gameId },
    });

    const totalWins = bettingHistories.filter((h) => h.result === 'won').length;
    const totalLosses = bettingHistories.filter((h) => h.result === 'lost').length;
    const winRate = totalWins + totalLosses > 0 ? (totalWins / (totalWins + totalLosses)) * 100 : 0;

    return {
      game,
      totalPlays: game.totalPlays,
      totalBetAmount: game.totalBetAmount,
      totalPayoutAmount: game.totalPayoutAmount,
      totalWins,
      totalLosses,
      winRate: parseFloat(winRate.toFixed(2)),
      houseEdge: game.houseEdge,
      rtp: game.rtp,
    };
  }
}
