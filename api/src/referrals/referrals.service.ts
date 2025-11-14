import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Referral } from '../entities/referral.entity';
import { User } from '../entities/user.entity';
import { WalletsService } from '../wallets/wallets.service';

@Injectable()
export class ReferralsService {
  constructor(
    @InjectRepository(Referral)
    private referralsRepository: Repository<Referral>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private walletsService: WalletsService,
  ) {}

  async getUserReferrals(userId: string, limit: number = 20, offset: number = 0) {
    const [referrals, total] = await this.referralsRepository.findAndCount({
      where: { referrerId: userId },
      take: limit,
      skip: offset,
      order: { createdAt: 'DESC' },
    });

    return { data: referrals, total };
  }

  async getReferralStats(userId: string) {
    const referrals = await this.referralsRepository.find({
      where: { referrerId: userId },
    });

    const activeReferrals = referrals.filter((r) => r.status === 'active');
    const totalBonusEarned = referrals.reduce((sum, r) => sum + parseFloat(r.bonusEarned.toString()), 0);
    const totalReferredBetAmount = referrals.reduce(
      (sum, r) => sum + parseFloat(r.referredUserTotalBetAmount.toString()),
      0,
    );

    const averageCommission =
      referrals.length > 0
        ? referrals.reduce((sum, r) => sum + r.commissionPercentage, 0) / referrals.length
        : 0;

    return {
      totalReferrals: referrals.length,
      activeReferrals: activeReferrals.length,
      totalBonusEarned: parseFloat(totalBonusEarned.toFixed(8)),
      totalReferredBetAmount: parseFloat(totalReferredBetAmount.toFixed(8)),
      averageCommission: parseFloat(averageCommission.toFixed(2)),
    };
  }

  async applyReferralCode(userId: string, referralCode: string): Promise<void> {
    const user = await this.usersRepository.findOne({ where: { id: userId } });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (user.referredById) {
      throw new BadRequestException('User already has a referrer');
    }

    const referrer = await this.usersRepository.findOne({
      where: { referralCode },
    });

    if (!referrer) {
      throw new NotFoundException('Referral code not found');
    }

    if (referrer.id === userId) {
      throw new BadRequestException('Cannot apply own referral code');
    }

    // Create referral relationship
    const referral = this.referralsRepository.create({
      referrerId: referrer.id,
      referredUserId: userId,
      commissionPercentage: 10,
    });

    await this.referralsRepository.save(referral);

    // Update user's referrer
    user.referredById = referrer.id;
    await this.usersRepository.save(user);
  }

  async processReferralBonus(userId: string, betAmount: number): Promise<void> {
    const user = await this.usersRepository.findOne({ where: { id: userId } });

    if (!user || !user.referredById) {
      return;
    }

    const referral = await this.referralsRepository.findOne({
      where: { referrerId: user.referredById, referredUserId: userId },
    });

    if (!referral || referral.status !== 'active') {
      return;
    }

    const bonus = parseFloat(((betAmount * referral.commissionPercentage) / 100).toFixed(8));

    if (bonus > 0) {
      // Add bonus to referrer's wallet
      await this.walletsService.addReferralBonus(referral.referrerId, bonus);

      // Update referral stats
      referral.bonusEarned += bonus;
      referral.referredUserBets += 1;
      referral.referredUserTotalBetAmount += betAmount;

      await this.referralsRepository.save(referral);

      // Update user's total earnings
      const referrer = await this.usersRepository.findOne({
        where: { id: referral.referrerId },
      });
      if (referrer) {
        referrer.totalEarnings += bonus;
        await this.usersRepository.save(referrer);
      }
    }
  }

  async getReferralLeaderboard(limit: number = 100, offset: number = 0) {
    const leaderboard = await this.referralsRepository
      .createQueryBuilder('referral')
      .select('referral.referrerId as userId')
      .addSelect('COUNT(*) as totalReferrals')
      .addSelect('SUM(referral.bonusEarned) as totalBonusEarned')
      .where('referral.status = :status', { status: 'active' })
      .groupBy('referral.referrerId')
      .orderBy('totalBonusEarned', 'DESC')
      .limit(limit)
      .offset(offset)
      .getRawMany();

    // Enrich with user information
    const enrichedLeaderboard = await Promise.all(
      leaderboard.map(async (entry, index) => {
        const user = await this.usersRepository.findOne({
          where: { id: entry.userId },
        });
        return {
          rank: index + 1,
          userId: entry.userId,
          username: user?.username,
          totalReferrals: parseInt(entry.totalReferrals),
          totalBonusEarned: parseFloat(entry.totalBonusEarned || 0),
        };
      }),
    );

    return enrichedLeaderboard;
  }
}
