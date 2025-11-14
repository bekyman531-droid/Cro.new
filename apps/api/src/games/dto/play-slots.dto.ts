import { IsNumber, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class PlaySlotsDto {
  @ApiProperty({ example: 10 })
  @IsNumber()
  @Min(0.01)
  betAmount: number;

  @ApiProperty({ example: 5 })
  @IsNumber()
  @Min(1)
  lines: number;
}
