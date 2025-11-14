import { IsNumber, IsPositive, IsOptional, IsString } from 'class-validator';

export class WalletResponseDto {
  id: string;
  userId: string;
  balance: number;
  totalDeposits: number;
  totalWithdrawals: number;
  totalWinnings: number;
  totalLosses: number;
  bonusBalance: number;
  transactionCount: number;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

export class TransactionResponseDto {
  id: string;
  walletId: string;
  type: string;
  amount: number;
  balanceBefore: number;
  balanceAfter: number;
  description?: string;
  referenceId?: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

export class DepositDto {
  @IsNumber()
  @IsPositive()
  amount: number;

  @IsOptional()
  @IsString()
  paymentMethod?: string;
}

export class WithdrawalDto {
  @IsNumber()
  @IsPositive()
  amount: number;

  @IsOptional()
  @IsString()
  withdrawalMethod?: string;
}

export class TransactionHistoryFilterDto {
  @IsOptional()
  @IsString()
  type?: string;

  @IsOptional()
  @IsString()
  status?: string;

  @IsOptional()
  startDate?: Date;

  @IsOptional()
  endDate?: Date;

  @IsOptional()
  limit?: number;

  @IsOptional()
  offset?: number;
}
