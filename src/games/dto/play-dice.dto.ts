import { IsNumber, Min, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class PlayDiceDto {
  @ApiProperty({ example: 25 })
  @IsNumber()
  @Min(0.01)
  betAmount: number;

  @ApiProperty({ example: 'over' })
  @IsEnum(['over', 'under'])
  prediction: 'over' | 'under';

  @ApiProperty({ example: 50 })
  @IsNumber()
  @Min(1)
  @Max(99)
  value: number;
}
