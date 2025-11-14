import { IsString, IsOptional } from 'class-validator';

export class ReferralResponseDto {
  id: string;
  referrerId: string;
  referredUserId: string;
  bonusEarned: number;
  referredUserBets: number;
  referredUserTotalBetAmount: number;
  status: string;
  commissionPercentage: number;
  createdAt: Date;
  updatedAt: Date;
}

export class ReferralStatsDto {
  totalReferrals: number;
  activeReferrals: number;
  totalBonusEarned: number;
  totalReferredBetAmount: number;
  averageCommission: number;
}

export class ReferralLeaderboardDto {
  userId: string;
  username: string;
  totalReferrals: number;
  totalBonusEarned: number;
  rank: number;
}

export class GetReferralCodeDto {
  @IsOptional()
  @IsString()
  referralCode?: string;
}

export class ApplyReferralCodeDto {
  @IsString()
  referralCode: string;
}
