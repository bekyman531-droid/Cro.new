import {
  IsString,
  IsOptional,
  IsNumber,
  IsPositive,
  IsEnum,
  IsBoolean,
} from 'class-validator';

export enum GameCategory {
  CASINO = 'casino',
  BETTING = 'betting',
  MINI_GAME = 'mini-game',
  TOURNAMENT = 'tournament',
}

export class CreateGameDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsEnum(GameCategory)
  category: GameCategory;

  @IsOptional()
  @IsString()
  imageUrl?: string;

  @IsNumber()
  @IsPositive()
  minBet: number;

  @IsOptional()
  @IsNumber()
  @IsPositive()
  maxBet?: number;

  @IsNumber()
  @IsPositive()
  houseEdge: number;

  @IsOptional()
  @IsNumber()
  rtp?: number;
}

export class UpdateGameDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsNumber()
  @IsPositive()
  minBet?: number;

  @IsOptional()
  @IsNumber()
  @IsPositive()
  maxBet?: number;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}

export class GameResponseDto {
  id: string;
  name: string;
  description?: string;
  category: string;
  imageUrl?: string;
  minBet: number;
  maxBet?: number;
  houseEdge: number;
  totalPlays: number;
  totalBetAmount: number;
  totalPayoutAmount: number;
  isActive: boolean;
  rtp: number;
  createdAt: Date;
  updatedAt: Date;
}

export class PlaceBetDto {
  @IsNumber()
  @IsPositive()
  betAmount: number;

  @IsOptional()
  @IsNumber()
  multiplier?: number;

  @IsOptional()
  @IsString()
  gameData?: string;
}

export class BetResultDto {
  @IsBoolean()
  won: boolean;

  @IsOptional()
  @IsNumber()
  winAmount?: number;

  @IsOptional()
  @IsNumber()
  multiplier?: number;

  @IsOptional()
  @IsString()
  gameData?: string;
}

export class BettingHistoryResponseDto {
  id: string;
  userId: string;
  gameId: string;
  betAmount: number;
  winAmount?: number;
  payout: number;
  result: string;
  multiplier: number;
  gameData?: string;
  createdAt: Date;
  updatedAt: Date;
}
