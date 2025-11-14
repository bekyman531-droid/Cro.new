import { IsString, IsNumber, IsEnum, IsObject } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { BetType } from '../entities/bet.entity';

export class PlaceBetDto {
  @ApiProperty({ example: 'uuid-event-id' })
  @IsString()
  eventId: string;

  @ApiProperty({ example: 25 })
  @IsNumber()
  amount: number;

  @ApiProperty({
    example: {
      sport: 'football',
      event: 'Manchester United vs Liverpool',
      market: 'match_winner',
      outcome: 'home_win',
      odds: 2.5
    }
  })
  @IsObject()
  selection: {
    sport: string;
    event: string;
    market: string;
    outcome: string;
    odds: number;
  };

  @ApiProperty({ example: 2.5 })
  @IsNumber()
  odds: number;

  @ApiProperty({ enum: BetType, required: false })
  @IsEnum(BetType)
  @IsOptional()
  type?: BetType = BetType.PREMATCH;
}
