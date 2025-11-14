import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Referral, ReferralStatus } from './entities/referral.entity';
import { User } from '../users/entities/user.entity';
import { WalletService } from '../wallet/wallet.service';
import { NotificationsService } from '../notifications/notifications.service';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'crypto';

@Injectable()
export class ReferralsService {
  constructor(
    @InjectRepository(Referral)
    private referralsRepository: Repository<Referral>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private walletService: WalletService,
    private notificationsService: NotificationsService,
    private configService: ConfigService,
  ) {}

  async generateReferralCode(userId: string): Promise<string> {
    let code: string;
    let isUnique = false;

    while (!isUnique) {
      code = this.generateRandomCode();
      const existing = await this.referralsRepository.findOne({
        where: { referralCode: code },
      });
      if (!existing) {
        isUnique = true;
      }
    }

    const referralBonus = parseFloat(this.configService.get('REFERRAL_BONUS') || '5');
    const minDeposit = parseFloat(this.configService.get('REFERRAL_MIN_DEPOSIT') || '10');

    const referral = this.referralsRepository.create({
      referrerId: userId,
      referralCode: code,
      bonusAmount: referralBonus,
      minDepositRequirement: minDeposit,
    });

    await this.referralsRepository.save(referral);
    return code;
  }

  async getReferralByCode(code: string): Promise<Referral> {
    return this.referralsRepository.findOne({
      where: { referralCode: code },
      relations: ['referrer'],
    });
  }

  async applyReferral(userId: string, referralCode: string): Promise<Referral> {
    const referral = await this.getReferralByCode(referralCode);
    if (!referral) {
      throw new NotFoundException('Invalid referral code');
    }

    if (referral.referredUserId) {
      throw new ConflictException('Referral code has already been used');
    }

    const user = await this.usersRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (user.referredBy) {
      throw new ConflictException('User has already used a referral code');
    }

    // Update referral
    await this.referralsRepository.update(referral.id, {
      referredUserId: userId,
      referredUserEmail: user.email,
      referredUserPhone: user.phoneNumber,
    });

    // Update user
    await this.usersRepository.update(userId, { referredBy: referral.referrerId });

    return this.referralsRepository.findOne({
      where: { id: referral.id },
      relations: ['referrer', 'referredUser'],
    });
  }

  async completeReferral(userId: string, depositAmount: number): Promise<Referral> {
    const user = await this.usersRepository.findOne({ where: { id: userId } });
    if (!user || !user.referredBy) {
      throw new NotFoundException('No referral found for this user');
    }

    const referral = await this.referralsRepository.findOne({
      where: {
        referrerId: user.referredBy,
        referredUserId: userId,
        status: ReferralStatus.PENDING,
      },
      relations: ['referrer', 'referredUser'],
    });

    if (!referral) {
      throw new NotFoundException('Pending referral not found');
    }

    // Update referral deposit amount
    const newDepositAmount = referral.referredUserDeposits + depositAmount;
    await this.referralsRepository.update(referral.id, {
      referredUserDeposits: newDepositAmount,
    });

    // Check if minimum deposit requirement is met
    if (newDepositAmount >= referral.minDepositRequirement) {
      await this.referralsRepository.update(referral.id, {
        status: ReferralStatus.COMPLETED,
        completedAt: new Date(),
      });

      // Award bonus to referrer
      await this.walletService.updateBalance(
        referral.referrerId,
        referral.bonusAmount,
        'bonus',
        `Referral bonus from ${user.firstName || user.email}`,
      );

      // Send notifications
      await this.notificationsService.sendReferralNotification(
        referral.referrerId,
        user.firstName || user.email,
        referral.bonusAmount,
      );

      await this.notificationsService.sendBonusNotification(
        userId,
        referral.bonusAmount,
        'Welcome bonus',
      );

      // Increment referrer count
      await this.usersRepository.increment({ id: referral.referrerId }, 'referralCount', 1);

      referral.status = ReferralStatus.COMPLETED;
      referral.completedAt = new Date();
    }

    return referral;
  }

  async getUserReferrals(
    userId: string,
    page = 1,
    limit = 10,
  ): Promise<{ referrals: Referral[]; total: number }> {
    const [referrals, total] = await this.referralsRepository
      .createQueryBuilder('referral')
      .leftJoinAndSelect('referral.referredUser', 'referredUser')
      .where('referral.referrerId = :userId', { userId })
      .orderBy('referral.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return { referrals, total };
  }

  async getUserReferralCode(userId: string): Promise<Referral> {
    let referral = await this.referralsRepository.findOne({
      where: { referrerId: userId },
    });

    if (!referral) {
      const code = await this.generateReferralCode(userId);
      referral = await this.referralsRepository.findOne({
        where: { referralCode: code },
      });
    }

    return referral;
  }

  async getReferralStats(userId?: string): Promise<any> {
    const queryBuilder = this.referralsRepository
      .createQueryBuilder('referral')
      .select('referral.status', 'status')
      .addSelect('COUNT(*)', 'count')
      .addSelect('SUM(referral.bonusAmount)', 'totalBonus')
      .addSelect('SUM(referral.referredUserDeposits)', 'totalDeposits');

    if (userId) {
      queryBuilder.where('referral.referrerId = :userId', { userId });
    }

    queryBuilder.groupBy('referral.status');

    const stats = await queryBuilder.getRawMany();

    const result = {
      totalReferrals: 0,
      pendingReferrals: 0,
      completedReferrals: 0,
      paidReferrals: 0,
      totalBonusPaid: 0,
      totalDepositsFromReferrals: 0,
    };

    stats.forEach(stat => {
      const count = parseInt(stat.count);
      const bonus = parseFloat(stat.totalBonus) || 0;
      const deposits = parseFloat(stat.totalDeposits) || 0;

      result.totalReferrals += count;
      result.totalBonusPaid += bonus;
      result.totalDepositsFromReferrals += deposits;

      switch (stat.status) {
        case ReferralStatus.PENDING:
          result.pendingReferrals = count;
          break;
        case ReferralStatus.COMPLETED:
          result.completedReferrals = count;
          break;
        case ReferralStatus.PAID:
          result.paidReferrals = count;
          break;
      }
    });

    return result;
  }

  async getAllReferrals(page = 1, limit = 10): Promise<{ referrals: Referral[]; total: number }> {
    const [referrals, total] = await this.referralsRepository
      .createQueryBuilder('referral')
      .leftJoinAndSelect('referral.referrer', 'referrer')
      .leftJoinAndSelect('referral.referredUser', 'referredUser')
      .orderBy('referral.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return { referrals, total };
  }

  private generateRandomCode(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 8; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  }

  async remove(id: string): Promise<void> {
    await this.referralsRepository.delete(id);
  }
}
