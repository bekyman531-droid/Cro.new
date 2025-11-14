import { IsString, IsEnum, IsOptional, IsArray, IsDate } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { SportType, EventStatus } from '../entities/sport-event.entity';

export class CreateEventDto {
  @ApiProperty({ example: 'Manchester United vs Liverpool' })
  @IsString()
  name: string;

  @ApiProperty({ enum: SportType })
  @IsEnum(SportType)
  sport: SportType;

  @ApiProperty({
    example: {
      home: { name: 'Manchester United', logo: 'url' },
      away: { name: 'Liverpool', logo: 'url' }
    }
  })
  teams: {
    home: {
      name: string;
      logo?: string;
      score?: number;
    };
    away: {
      name: string;
      logo?: string;
      score?: number;
    };
  };

  @ApiProperty({
    example: {
      homeWin: 2.5,
      draw: 3.2,
      awayWin: 2.8,
      overUnder: { line: 2.5, over: 1.9, under: 1.9 },
      handicap: { line: -1, home: 2.1, away: 1.7 }
    }
  })
  odds: {
    homeWin: number;
    draw: number;
    awayWin: number;
    overUnder?: {
      line: number;
      over: number;
      under: number;
    };
    handicap?: {
      line: number;
      home: number;
      away: number;
    };
  };

  @ApiProperty({ example: '2024-12-01T20:00:00Z' })
  @IsDate()
  startTime: Date;

  @ApiProperty({ example: 'Old Trafford', required: false })
  @IsString()
  @IsOptional()
  venue?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  metadata?: Record<string, any>;
}
