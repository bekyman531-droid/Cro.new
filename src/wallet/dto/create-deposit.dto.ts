import { IsNumber, IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateDepositDto {
  @ApiProperty({ example: 100 })
  @IsNumber()
  amount: number;

  @ApiProperty({ example: '0x1234567890abcdef' })
  @IsString()
  transactionHash: string;

  @ApiProperty({ example: 'Deposit from USDT', required: false })
  @IsString()
  @IsOptional()
  description?: string;
}
