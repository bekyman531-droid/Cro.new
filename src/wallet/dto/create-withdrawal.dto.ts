import { IsNumber, IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateWithdrawalDto {
  @ApiProperty({ example: 50 })
  @IsNumber()
  amount: number;

  @ApiProperty({ example: 'UQDsnXUp0ug1_lY4WSaKGN_PCLNZ_O26VE6EZK30MJpfJUIM' })
  @IsString()
  toAddress: string;

  @ApiProperty({ example: 'Withdrawal to personal wallet', required: false })
  @IsString()
  @IsOptional()
  description?: string;
}
