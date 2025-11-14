import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Bet, BetType, BetStatus, BetResult } from './entities/bet.entity';
import { SportEvent, SportType, EventStatus } from './entities/sport-event.entity';
import { User } from '../users/entities/user.entity';
import { WalletService } from '../wallet/wallet.service';

@Injectable()
export class BettingService {
  constructor(
    @InjectRepository(Bet)
    private betsRepository: Repository<Bet>,
    @InjectRepository(SportEvent)
    private sportEventsRepository: Repository<SportEvent>,
    private walletService: WalletService,
  ) {}

  async createEvent(eventData: Partial<SportEvent>): Promise<SportEvent> {
    const event = this.sportEventsRepository.create(eventData);
    return this.sportEventsRepository.save(event);
  }

  async findAllEvents(
    page = 1,
    limit = 10,
    filters?: {
      sport?: SportType;
      status?: EventStatus;
      startDate?: Date;
      endDate?: Date;
    },
  ): Promise<{ events: SportEvent[]; total: number }> {
    const queryBuilder = this.sportEventsRepository
      .createQueryBuilder('event')
      .orderBy('event.startTime', 'ASC');

    if (filters?.sport) {
      queryBuilder.andWhere('event.sport = :sport', { sport: filters.sport });
    }

    if (filters?.status) {
      queryBuilder.andWhere('event.status = :status', { status: filters.status });
    }

    if (filters?.startDate) {
      queryBuilder.andWhere('event.startTime >= :startDate', { startDate: filters.startDate });
    }

    if (filters?.endDate) {
      queryBuilder.andWhere('event.startTime <= :endDate', { endDate: filters.endDate });
    }

    const [events, total] = await queryBuilder
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return { events, total };
  }

  async findEventById(id: string): Promise<SportEvent> {
    return this.sportEventsRepository.findOne({
      where: { id },
      relations: ['bets'],
    });
  }

  async updateEvent(id: string, updateData: Partial<SportEvent>): Promise<SportEvent> {
    await this.sportEventsRepository.update(id, updateData);
    return this.findEventById(id);
  }

  async updateLiveOdds(eventId: string, odds: any): Promise<SportEvent> {
    await this.sportEventsRepository.update(eventId, {
      liveOdds: {
        ...odds,
        lastUpdated: new Date(),
      },
    });
    return this.findEventById(eventId);
  }

  async updateLiveData(eventId: string, liveData: any): Promise<SportEvent> {
    await this.sportEventsRepository.update(eventId, {
      liveData: {
        ...liveData,
        lastUpdated: new Date(),
      },
    });
    return this.findEventById(eventId);
  }

  async placeBet(
    userId: string,
    eventId: string,
    amount: number,
    selection: any,
    odds: number,
    type: BetType = BetType.PREMATCH,
  ): Promise<Bet> {
    const event = await this.findEventById(eventId);
    if (!event) {
      throw new NotFoundException('Event not found');
    }

    if (event.status === EventStatus.FINISHED || event.status === EventStatus.CANCELLED) {
      throw new BadRequestException('Event is not available for betting');
    }

    if (type === BetType.PREMATCH && event.status === EventStatus.LIVE) {
      throw new BadRequestException('Cannot place prematch bet on live event');
    }

    // Check user balance
    const walletBalance = await this.walletService.getBalance(userId);
    if (walletBalance.balance < amount) {
      throw new BadRequestException('Insufficient balance');
    }

    const potentialWin = amount * odds;

    // Deduct bet amount from wallet
    await this.walletService.updateBalance(userId, amount, 'bet', `Bet on ${event.name}`);

    // Create bet
    const bet = this.betsRepository.create({
      userId,
      type,
      amount,
      odds,
      potentialWin,
      balance: walletBalance.balance - amount,
      selection: {
        ...selection,
        eventId,
        odds,
      },
      eventDate: event.startTime,
    });

    return this.betsRepository.save(bet);
  }

  async placeParlayBet(
    userId: string,
    amount: number,
    selections: Array<{
      eventId: string;
      selection: any;
      odds: number;
    }>,
  ): Promise<Bet> {
    // Validate all events
    for (const sel of selections) {
      const event = await this.findEventById(sel.eventId);
      if (!event || event.status === EventStatus.FINISHED || event.status === EventStatus.CANCELLED) {
        throw new BadRequestException(`Event ${sel.eventId} is not available for betting`);
      }
    }

    // Calculate combined odds
    const combinedOdds = selections.reduce((acc, sel) => acc * sel.odds, 1);
    const potentialWin = amount * combinedOdds;

    // Check user balance
    const walletBalance = await this.walletService.getBalance(userId);
    if (walletBalance.balance < amount) {
      throw new BadRequestException('Insufficient balance');
    }

    // Deduct bet amount from wallet
    await this.walletService.updateBalance(userId, amount, 'bet', 'Parlay bet');

    // Create parlay bet
    const bet = this.betsRepository.create({
      userId,
      type: BetType.PREMATCH,
      amount,
      odds: combinedOdds,
      potentialWin,
      balance: walletBalance.balance - amount,
      parlay: selections.map(sel => ({
        selection: sel.selection,
        odds: sel.odds,
        status: BetResult.PENDING,
      })),
    });

    return this.betsRepository.save(bet);
  }

  async settleEvent(eventId: string, result: any): Promise<SportEvent> {
    const event = await this.findEventById(eventId);
    if (!event) {
      throw new NotFoundException('Event not found');
    }

    // Update event result
    await this.sportEventsRepository.update(eventId, {
      status: EventStatus.FINISHED,
      result,
      endTime: new Date(),
    });

    // Settle all bets for this event
    const bets = await this.betsRepository.find({
      where: {
        'selection.eventId': eventId,
        status: BetStatus.PENDING,
      },
      relations: ['user'],
    });

    for (const bet of bets) {
      await this.settleBet(bet.id, result);
    }

    return this.findEventById(eventId);
  }

  async settleBet(betId: string, eventResult?: any): Promise<Bet> {
    const bet = await this.betsRepository.findOne({
      where: { id: betId },
      relations: ['user'],
    });

    if (!bet) {
      throw new NotFoundException('Bet not found');
    }

    if (bet.status !== BetStatus.PENDING) {
      throw new BadRequestException('Bet is already settled');
    }

    let won = false;
    let actualWin = 0;
    let status: BetStatus;

    if (bet.parlay) {
      // Handle parlay bet settlement
      let allWon = true;
      let anyLost = false;

      for (const leg of bet.parlay) {
        // This would need to be implemented based on actual event results
        // For now, we'll assume first leg wins for demo
        const legWon = Math.random() > 0.5; // Random for demo
        leg.status = legWon ? BetResult.WIN : BetResult.LOSE;
        
        if (!legWon) {
          anyLost = true;
          allWon = false;
          break;
        }
      }

      won = allWon && !anyLost;
      if (won) {
        actualWin = bet.potentialWin;
        status = BetStatus.WON;
      } else {
        status = BetStatus.LOST;
      }
    } else {
      // Handle single bet settlement
      // This would need to be implemented based on actual event results
      // For now, we'll simulate with random
      won = Math.random() > 0.5; // Random for demo
      
      if (won) {
        actualWin = bet.potentialWin;
        status = BetStatus.WON;
      } else {
        status = BetStatus.LOST;
      }
    }

    const netResult = actualWin - bet.amount;

    // Update bet
    await this.betsRepository.update(betId, {
      status,
      actualWin,
      netResult,
      settledAt: new Date(),
      result: eventResult,
    });

    // Update user balance if won
    if (won) {
      await this.walletService.updateBalance(
        bet.userId,
        actualWin,
        'win',
        `Bet win from ${bet.selection.event}`,
      );
    }

    return this.betsRepository.findOne({
      where: { id: betId },
      relations: ['user'],
    });
  }

  async getUserBets(
    userId: string,
    page = 1,
    limit = 10,
    filters?: {
      type?: BetType;
      status?: BetStatus;
      startDate?: Date;
      endDate?: Date;
    },
  ): Promise<{ bets: Bet[]; total: number }> {
    const queryBuilder = this.betsRepository
      .createQueryBuilder('bet')
      .where('bet.userId = :userId', { userId })
      .orderBy('bet.createdAt', 'DESC');

    if (filters?.type) {
      queryBuilder.andWhere('bet.type = :type', { type: filters.type });
    }

    if (filters?.status) {
      queryBuilder.andWhere('bet.status = :status', { status: filters.status });
    }

    if (filters?.startDate) {
      queryBuilder.andWhere('bet.createdAt >= :startDate', { startDate: filters.startDate });
    }

    if (filters?.endDate) {
      queryBuilder.andWhere('bet.createdAt <= :endDate', { endDate: filters.endDate });
    }

    const [bets, total] = await queryBuilder
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return { bets, total };
  }

  async getBettingStats(userId?: string): Promise<any> {
    const queryBuilder = this.betsRepository
      .createQueryBuilder('bet')
      .select('bet.type', 'type')
      .addSelect('bet.status', 'status')
      .addSelect('COUNT(*)', 'count')
      .addSelect('SUM(bet.amount)', 'totalAmount')
      .addSelect('SUM(bet.actualWin)', 'totalWin')
      .addSelect('SUM(bet.netResult)', 'totalNetResult');

    if (userId) {
      queryBuilder.where('bet.userId = :userId', { userId });
    }

    queryBuilder.groupBy('bet.type, bet.status');

    const stats = await queryBuilder.getRawMany();

    const result = {
      totalBets: 0,
      totalAmount: 0,
      totalWin: 0,
      totalLoss: 0,
      netProfit: 0,
      winRate: 0,
      roi: 0,
    };

    let wonBets = 0;
    let totalBetsValue = 0;

    stats.forEach(stat => {
      const count = parseInt(stat.count);
      const amount = parseFloat(stat.totalAmount) || 0;
      const win = parseFloat(stat.totalWin) || 0;
      const netResult = parseFloat(stat.totalNetResult) || 0;

      result.totalBets += count;
      result.totalAmount += amount;

      if (stat.status === BetStatus.WON) {
        result.totalWin += win;
        wonBets += count;
      } else if (stat.status === BetStatus.LOST) {
        result.totalLoss += amount;
      }

      result.netProfit += netResult;
      totalBetsValue += amount;
    });

    result.winRate = result.totalBets > 0 ? (wonBets / result.totalBets) * 100 : 0;
    result.roi = totalBetsValue > 0 ? (result.netProfit / totalBetsValue) * 100 : 0;

    return result;
  }

  async getLiveEvents(): Promise<SportEvent[]> {
    return this.sportEventsRepository.find({
      where: { status: EventStatus.LIVE },
      order: { startTime: 'ASC' },
    });
  }

  async getUpcomingEvents(hours = 24): Promise<SportEvent[]> {
    const startDate = new Date();
    const endDate = new Date(startDate.getTime() + hours * 60 * 60 * 1000);

    return this.sportEventsRepository.find({
      where: {
        status: EventStatus.SCHEDULED,
        startTime: {
          $gte: startDate,
          $lte: endDate,
        },
      },
      order: { startTime: 'ASC' },
    });
  }

  async removeEvent(id: string): Promise<void> {
    await this.sportEventsRepository.delete(id);
  }

  async removeBet(id: string): Promise<void> {
    await this.betsRepository.delete(id);
  }
}
