import { IsNumber, Min, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class PlayCoinTossDto {
  @ApiProperty({ example: 10 })
  @IsNumber()
  @Min(0.01)
  betAmount: number;

  @ApiProperty({ example: 'heads' })
  @IsEnum(['heads', 'tails'])
  choice: 'heads' | 'tails';
}
