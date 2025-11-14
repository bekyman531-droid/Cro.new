import { IsString, IsOptional, IsEmail } from 'class-validator';

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  firstName?: string;

  @IsOptional()
  @IsString()
  lastName?: string;

  @IsOptional()
  @IsEmail()
  email?: string;
}

export class UserResponseDto {
  id: string;
  email: string;
  username: string;
  firstName?: string;
  lastName?: string;
  status: string;
  emailVerified: boolean;
  lastLogin?: Date;
  referralCode?: string;
  totalEarnings: number;
  level: number;
  experience: number;
  createdAt: Date;
  updatedAt: Date;
}

export class UserProfileDto {
  user: UserResponseDto;
  wallet: {
    balance: number;
    totalDeposits: number;
    totalWithdrawals: number;
    totalWinnings: number;
    totalLosses: number;
    bonusBalance: number;
  };
}
