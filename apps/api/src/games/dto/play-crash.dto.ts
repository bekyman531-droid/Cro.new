import { IsNumber, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class PlayCrashDto {
  @ApiProperty({ example: 50 })
  @IsNumber()
  @Min(0.01)
  betAmount: number;

  @ApiProperty({ example: 2.5 })
  @IsNumber()
  @Min(1.01)
  cashoutMultiplier: number;
}
