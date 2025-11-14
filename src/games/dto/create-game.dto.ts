import { IsString, IsEnum, IsNumber, IsOptional, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { GameType, GameStatus } from '../entities/game.entity';

export class CreateGameDto {
  @ApiProperty({ example: 'Lucky Slots' })
  @IsString()
  name: string;

  @ApiProperty({ enum: GameType })
  @IsEnum(GameType)
  type: GameType;

  @ApiProperty({ example: 'Classic slot machine game', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: 5.0, required: false })
  @IsNumber()
  @IsOptional()
  @Min(0)
  @Max(100)
  houseEdge?: number;

  @ApiProperty({ example: 0.1, required: false })
  @IsNumber()
  @IsOptional()
  @Min(0)
  minBet?: number;

  @ApiProperty({ example: 1000, required: false })
  @IsNumber()
  @IsOptional()
  @Min(0)
  maxBet?: number;

  @ApiProperty({ example: 10000, required: false })
  @IsNumber()
  @IsOptional()
  @Min(0)
  maxWin?: number;

  @ApiProperty({ example: { red: 2, black: 2, green: 35 }, required: false })
  @IsOptional()
  odds?: Record<string, number>;

  @ApiProperty({ required: false })
  @IsOptional()
  config?: Record<string, any>;

  @ApiProperty({ required: false })
  @IsOptional()
  imageUrl?: string;
}
