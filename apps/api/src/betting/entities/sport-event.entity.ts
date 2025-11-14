import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Bet } from './bet.entity';

export enum SportType {
  FOOTBALL = 'football',
  BASKETBALL = 'basketball',
  TENNIS = 'tennis',
  BASEBALL = 'baseball',
  HOCKEY = 'hockey',
  SOCCER = 'soccer',
  CRICKET = 'cricket',
  BOXING = 'boxing',
  MMA = 'mma',
  GOLF = 'golf',
}

export enum EventStatus {
  SCHEDULED = 'scheduled',
  LIVE = 'live',
  FINISHED = 'finished',
  CANCELLED = 'cancelled',
  POSTPONED = 'postponed',
}

@Entity('sport_events')
export class SportEvent {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ type: 'enum', enum: SportType })
  sport: SportType;

  @Column({ type: 'enum', enum: EventStatus, default: EventStatus.SCHEDULED })
  status: EventStatus;

  @Column({ type: 'jsonb' })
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

  @Column({ type: 'jsonb' })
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

  @Column({ type: 'jsonb', nullable: true })
  liveOdds: {
    homeWin: number;
    draw: number;
    awayWin: number;
    lastUpdated: Date;
  };

  @Column({ type: 'jsonb', nullable: true })
  liveData: {
    currentScore: {
      home: number;
      away: number;
    };
    time: string;
    period: string;
    possession?: string;
    lastUpdated: Date;
  };

  @Column()
  startTime: Date;

  @Column({ nullable: true })
  endTime: Date;

  @Column({ nullable: true })
  venue: string;

  @Column({ type: 'jsonb', nullable: true })
  result: {
    finalScore: {
      home: number;
      away: number;
    };
    winner: string;
    details?: any;
  };

  @Column({ type: 'jsonb', nullable: true })
  statistics: {
    totalBets: number;
    totalAmount: number;
    homeBets: number;
    drawBets: number;
    awayBets: number;
  };

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @OneToMany(() => Bet, bet => bet.event)
  bets: Bet[];
}
