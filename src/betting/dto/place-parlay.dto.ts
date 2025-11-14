import { IsNumber, IsArray, IsObject } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class PlaceParlayDto {
  @ApiProperty({ example: 50 })
  @IsNumber()
  amount: number;

  @ApiProperty({
    example: [
      {
        eventId: 'uuid-event-1',
        selection: {
          sport: 'football',
          event: 'Manchester United vs Liverpool',
          market: 'match_winner',
          outcome: 'home_win'
        },
        odds: 2.5
      },
      {
        eventId: 'uuid-event-2',
        selection: {
          sport: 'basketball',
          event: 'Lakers vs Celtics',
          market: 'match_winner',
          outcome: 'away_win'
        },
        odds: 1.8
      }
    ]
  })
  @IsArray()
  selections: Array<{
    eventId: string;
    selection: any;
    odds: number;
  }>;
}
