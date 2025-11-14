import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Bonus, BonusType, BonusStatus } from './entities/bonus.entity';
import { UserBonus, UserBonusStatus } from './entities/user-bonus.entity';
import { User } from '../users/entities/user.entity';
import { WalletService } from '../wallet/wallet.service';
import { NotificationsService } from '../notifications/notifications.service';
import * as crypto from 'crypto';

@Injectable()
export class BonusesService {
  constructor(
    @InjectRepository(Bonus)
    private bonusesRepository: Repository<Bonus>,
    @InjectRepository(UserBonus)
    private userBonusesRepository: Repository<UserBonus>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private walletService: WalletService,
    private notificationsService: NotificationsService,
  ) {}

  async createBonus(bonusData: Partial<Bonus>): Promise<Bonus> {
    const bonus = this.bonusesRepository.create(bonusData);
    return this.bonusesRepository.save(bonus);
  }

  async findAllBonuses(status?: BonusStatus): Promise<Bonus[]> {
    const queryBuilder = this.bonusesRepository.createQueryBuilder('bonus');
    
    if (status) {
      queryBuilder.where('bonus.status = :status', { status });
    }
    
    return queryBuilder.orderBy('bonus.createdAt', 'DESC').getMany();
  }

  async findBonusById(id: string): Promise<Bonus> {
    return this.bonusesRepository.findOne({
      where: { id },
      relations: ['userBonuses'],
    });
  }

  async findBonusByCode(code: string): Promise<Bonus> {
    return this.bonusesRepository.findOne({
      where: { code, status: BonusStatus.ACTIVE },
      relations: ['userBonuses'],
    });
  }

  async updateBonus(id: string, updateData: Partial<Bonus>): Promise<Bonus> {
    await this.bonusesRepository.update(id, updateData);
    return this.findBonusById(id);
  }

  async claimBonus(userId: string, bonusId: string): Promise<UserBonus> {
    const bonus = await this.findBonusById(bonusId);
    if (!bonus) {
      throw new NotFoundException('Bonus not found');
    }

    if (bonus.status !== BonusStatus.ACTIVE) {
      throw new BadRequestException('Bonus is not active');
    }

    // Check if bonus is still valid
    const now = new Date();
    if (bonus.validFrom && now < bonus.validFrom) {
      throw new BadRequestException('Bonus is not yet valid');
    }

    if (bonus.validUntil && now > bonus.validUntil) {
      throw new BadRequestException('Bonus has expired');
    }

    // Check usage limit
    if (bonus.usageLimit > 0 && bonus.usageCount >= bonus.usageLimit) {
      throw new BadRequestException('Bonus usage limit reached');
    }

    // Check if user already claimed this bonus (if it's one-time)
    if (bonus.isOneTime) {
      const existingUserBonus = await this.userBonusesRepository.findOne({
        where: { userId, bonusId, status: UserBonusStatus.ACTIVE },
      });
      if (existingUserBonus) {
        throw new BadRequestException('You have already claimed this bonus');
      }
    }

    const user = await this.usersRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Calculate bonus amount
    let bonusAmount = bonus.amount;
    if (bonus.percentage > 0) {
      // For percentage-based bonuses, we'd need to determine the base amount
      // This could be based on deposit amount, user balance, etc.
      // For now, we'll use the fixed amount
    }

    // Create user bonus
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + bonus.duration);

    const userBonus = this.userBonusesRepository.create({
      userId,
      bonusId,
      amount: bonusAmount,
      amountRemaining: bonusAmount,
      wageringRequirement: bonus.wageringRequirement * bonusAmount,
      wageringRemaining: bonus.wageringRequirement * bonusAmount,
      issuedAt: new Date(),
      expiresAt,
    });

    const savedUserBonus = await this.userBonusesRepository.save(userBonus);

    // Update bonus usage count
    await this.bonusesRepository.increment({ id: bonusId }, 'usageCount', 1);

    // Add bonus to user wallet
    await this.walletService.updateBalance(
      userId,
      bonusAmount,
      'bonus',
      `${bonus.name} bonus claimed`,
    );

    // Send notification
    await this.notificationsService.sendBonusNotification(
      userId,
      bonusAmount,
      bonus.name,
    );

    return savedUserBonus;
  }

  async claimBonusByCode(userId: string, code: string): Promise<UserBonus> {
    const bonus = await this.findBonusByCode(code);
    if (!bonus) {
      throw new NotFoundException('Invalid bonus code');
    }

    return this.claimBonus(userId, bonus.id);
  }

  async getUserBonuses(
    userId: string,
    status?: UserBonusStatus,
  ): Promise<UserBonus[]> {
    const queryBuilder = this.userBonusesRepository
      .createQueryBuilder('userBonus')
      .leftJoinAndSelect('userBonus.bonus', 'bonus')
      .where('userBonus.userId = :userId', { userId })
      .orderBy('userBonus.createdAt', 'DESC');

    if (status) {
      queryBuilder.andWhere('userBonus.status = :status', { status });
    }

    return queryBuilder.getMany();
  }

  async useBonusAmount(userBonusId: string, amount: number): Promise<UserBonus> {
    const userBonus = await this.userBonusesRepository.findOne({
      where: { id: userBonusId },
      relations: ['user', 'bonus'],
    });

    if (!userBonus) {
      throw new NotFoundException('User bonus not found');
    }

    if (userBonus.status !== UserBonusStatus.ACTIVE) {
      throw new BadRequestException('Bonus is not active');
    }

    if (userBonus.amountRemaining < amount) {
      throw new BadRequestException('Insufficient bonus balance');
    }

    const newAmountRemaining = userBonus.amountRemaining - amount;
    const newAmountUsed = userBonus.amountUsed + amount;

    const updateData: Partial<UserBonus> = {
      amountUsed: newAmountUsed,
      amountRemaining: newAmountRemaining,
    };

    if (newAmountRemaining <= 0) {
      updateData.status = UserBonusStatus.USED;
      updateData.usedAt = new Date();
    }

    await this.userBonusesRepository.update(userBonusId, updateData);

    return this.userBonusesRepository.findOne({
      where: { id: userBonusId },
      relations: ['user', 'bonus'],
    });
  }

  async updateWageringProgress(userBonusId: string, wagerAmount: number): Promise<UserBonus> {
    const userBonus = await this.userBonusesRepository.findOne({
      where: { id: userBonusId },
    });

    if (!userBonus) {
      throw new NotFoundException('User bonus not found');
    }

    if (userBonus.status !== UserBonusStatus.ACTIVE) {
      return userBonus;
    }

    const newWageringProgress = userBonus.wageringProgress + wagerAmount;
    const newWageringRemaining = Math.max(0, userBonus.wageringRequirement - newWageringProgress);

    await this.userBonusesRepository.update(userBonusId, {
      wageringProgress: newWageringProgress,
      wageringRemaining: newWageringRemaining,
    });

    return this.userBonusesRepository.findOne({ where: { id: userBonusId } });
  }

  async expireUserBonuses(): Promise<void> {
    const expiredBonuses = await this.userBonusesRepository.find({
      where: {
        status: UserBonusStatus.ACTIVE,
        expiresAt: { $lt: new Date() },
      },
    });

    for (const bonus of expiredBonuses) {
      await this.userBonusesRepository.update(bonus.id, {
        status: UserBonusStatus.EXPIRED,
        expiredAt: new Date(),
      });
    }
  }

  async giveWelcomeBonus(userId: string): Promise<UserBonus> {
    const welcomeBonus = await this.bonusesRepository.findOne({
      where: { type: BonusType.WELCOME, status: BonusStatus.ACTIVE },
    });

    if (welcomeBonus) {
      return this.claimBonus(userId, welcomeBonus.id);
    }

    return null;
  }

  async giveDepositBonus(userId: string, depositAmount: number): Promise<UserBonus> {
    const depositBonus = await this.bonusesRepository.findOne({
      where: { type: BonusType.DEPOSIT, status: BonusStatus.ACTIVE },
    });

    if (depositBonus && depositAmount >= depositBonus.minDeposit) {
      // Calculate bonus amount based on percentage or fixed amount
      let bonusAmount = depositBonus.amount;
      if (depositBonus.percentage > 0) {
        bonusAmount = Math.min(depositAmount * (depositBonus.percentage / 100), depositBonus.maxBonus);
      }

      // Create custom bonus for this deposit
      const customBonus = await this.bonusesRepository.save({
        code: `DEPOSIT_${Date.now()}`,
        name: 'Deposit Bonus',
        description: `Bonus for deposit of $${depositAmount}`,
        type: BonusType.DEPOSIT,
        status: BonusStatus.ACTIVE,
        amount: bonusAmount,
        wageringRequirement: depositBonus.wageringRequirement,
        duration: depositBonus.duration,
        isOneTime: true,
        validFrom: new Date(),
        validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
      });

      return this.claimBonus(userId, customBonus.id);
    }

    return null;
  }

  async giveDailyLoginBonus(userId: string): Promise<UserBonus> {
    // Check if user already received daily bonus today
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existingBonus = await this.userBonusesRepository.findOne({
      where: {
        userId,
        issuedAt: { $gte: today },
        bonus: { type: BonusType.DAILY_LOGIN },
      },
    });

    if (existingBonus) {
      throw new BadRequestException('Daily login bonus already claimed today');
    }

    const dailyBonus = await this.bonusesRepository.findOne({
      where: { type: BonusType.DAILY_LOGIN, status: BonusStatus.ACTIVE },
    });

    if (dailyBonus) {
      return this.claimBonus(userId, dailyBonus.id);
    }

    return null;
  }

  async getBonusStats(userId?: string): Promise<any> {
    const queryBuilder = this.userBonusesRepository
      .createQueryBuilder('userBonus')
      .leftJoin('userBonus.bonus', 'bonus')
      .select('bonus.type', 'type')
      .addSelect('userBonus.status', 'status')
      .addSelect('COUNT(*)', 'count')
      .addSelect('SUM(userBonus.amount)', 'totalAmount')
      .addSelect('SUM(userBonus.amountUsed)', 'totalUsed');

    if (userId) {
      queryBuilder.where('userBonus.userId = :userId', { userId });
    }

    queryBuilder.groupBy('bonus.type, userBonus.status');

    const stats = await queryBuilder.getRawMany();

    const result = {
      totalBonuses: 0,
      totalAmount: 0,
      totalUsed: 0,
      activeBonuses: 0,
      expiredBonuses: 0,
      usedBonuses: 0,
    };

    stats.forEach(stat => {
      const count = parseInt(stat.count);
      const amount = parseFloat(stat.totalAmount) || 0;
      const used = parseFloat(stat.totalUsed) || 0;

      result.totalBonuses += count;
      result.totalAmount += amount;
      result.totalUsed += used;

      switch (stat.status) {
        case UserBonusStatus.ACTIVE:
          result.activeBonuses += count;
          break;
        case UserBonusStatus.EXPIRED:
          result.expiredBonuses += count;
          break;
        case UserBonusStatus.USED:
          result.usedBonuses += count;
          break;
      }
    });

    return result;
  }

  async removeBonus(id: string): Promise<void> {
    await this.bonusesRepository.delete(id);
  }

  async removeUserBonus(id: string): Promise<void> {
    await this.userBonusesRepository.delete(id);
  }
}
