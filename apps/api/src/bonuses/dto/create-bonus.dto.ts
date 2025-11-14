import { IsString, IsEnum, IsNumber, IsOptional, Min, IsObject } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { BonusType, BonusStatus } from '../entities/bonus.entity';

export class CreateBonusDto {
  @ApiProperty({ example: 'WELCOME100' })
  @IsString()
  code: string;

  @ApiProperty({ example: 'Welcome Bonus' })
  @IsString()
  name: string;

  @ApiProperty({ example: '100% bonus up to $100 for new players' })
  @IsString()
  description: string;

  @ApiProperty({ enum: BonusType })
  @IsEnum(BonusType)
  type: BonusType;

  @ApiProperty({ example: 100, required: false })
  @IsNumber()
  @IsOptional()
  @Min(0)
  amount?: number;

  @ApiProperty({ example: 100, required: false })
  @IsNumber()
  @IsOptional()
  @Min(0)
  percentage?: number;

  @ApiProperty({ example: 10, required: false })
  @IsNumber()
  @IsOptional()
  @Min(0)
  minDeposit?: number;

  @ApiProperty({ example: 100, required: false })
  @IsNumber()
  @IsOptional()
  @Min(0)
  maxBonus?: number;

  @ApiProperty({ example: 30, required: false })
  @IsNumber()
  @IsOptional()
  @Min(0)
  wageringRequirement?: number;

  @ApiProperty({ example: 30, required: false })
  @IsNumber()
  @IsOptional()
  @Min(0)
  duration?: number;

  @ApiProperty({ example: 1000, required: false })
  @IsNumber()
  @IsOptional()
  @Min(0)
  usageLimit?: number;

  @ApiProperty({ example: true, required: false })
  @IsOptional()
  isOneTime?: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  conditions?: Record<string, any>;

  @ApiProperty({ required: false })
  @IsOptional()
  restrictions?: Record<string, any>;
}
