import { IsString, IsNumber, Min, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class PlayRouletteDto {
  @ApiProperty({ example: 25 })
  @IsNumber()
  @Min(0.01)
  betAmount: number;

  @ApiProperty({ example: 'number' })
  @IsString()
  @IsEnum(['number', 'color', 'even', 'odd', 'low', 'high'])
  betType: string;

  @ApiProperty({ example: 'red' })
  @IsString()
  betValue: string;
}
