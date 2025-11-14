import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

export enum BetType {
  SPORTS = 'sports',
  LIVE = 'live',
  PREMATCH = 'prematch',
}

export enum BetStatus {
  PENDING = 'pending',
  WON = 'won',
  LOST = 'lost',
  CANCELLED = 'cancelled',
  PUSH = 'push',
}

export enum BetResult {
  PENDING = 'pending',
  WIN = 'win',
  LOSE = 'lose',
  PUSH = 'push',
  CANCELLED = 'cancelled',
}

@Entity('bets')
export class Bet {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, user => user.bets)
  @JoinColumn()
  user: User;

  @Column({ type: 'uuid' })
  userId: string;

  @Column({ type: 'enum', enum: BetType })
  type: BetType;

  @Column({ type: 'enum', enum: BetStatus, default: BetStatus.PENDING })
  status: BetStatus;

  @Column({ type: 'decimal', precision: 18, scale: 8 })
  amount: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  odds: number;

  @Column({ type: 'decimal', precision: 18, scale: 8 })
  potentialWin: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  actualWin: number;

  @Column({ type: 'decimal', precision: 18, scale: 8 })
  netResult: number;

  @Column({ type: 'jsonb' })
  selection: {
    sport: string;
    event: string;
    market: string;
    outcome: string;
    odds: number;
    eventId: string;
    marketId: string;
  };

  @Column({ type: 'jsonb', nullable: true })
  parlay: Array<{
    selection: any;
    odds: number;
    status: BetResult;
  }>;

  @Column({ type: 'jsonb', nullable: true })
  liveData: {
    currentScore?: any;
    time?: string;
    status?: string;
  };

  @Column({ type: 'jsonb', nullable: true })
  result: {
    finalScore?: any;
    outcome?: string;
    settledAt?: Date;
  };

  @Column({ type: 'decimal', precision: 18, scale: 8 })
  balance: number;

  @Column({ nullable: true })
  eventDate: Date;

  @Column({ nullable: true })
  settledAt: Date;

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
