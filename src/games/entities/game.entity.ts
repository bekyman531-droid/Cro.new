import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { GameSession } from './game-session.entity';

export enum GameType {
  SLOTS = 'slots',
  ROULETTE = 'roulette',
  BLACKJACK = 'blackjack',
  CRASH = 'crash',
  COIN_TOSS = 'coin_toss',
  DICE = 'dice',
  SPIN_WIN = 'spin_win',
  AVIATOR = 'aviator',
}

export enum GameStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  MAINTENANCE = 'maintenance',
}

@Entity('games')
export class Game {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  name: string;

  @Column({ type: 'enum', enum: GameType })
  type: GameType;

  @Column({ default: GameStatus.ACTIVE })
  status: GameStatus;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'jsonb', nullable: true })
  config: Record<string, any>;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  houseEdge: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  minBet: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  maxBet: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  maxWin: number;

  @Column({ type: 'jsonb', nullable: true })
  odds: Record<string, number>;

  @Column({ default: 0 })
  totalPlays: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  totalWagered: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  totalWon: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  totalLost: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  rtp: number; // Return to Player percentage

  @Column({ nullable: true })
  imageUrl: string;

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @OneToMany(() => GameSession, session => session.game)
  sessions: GameSession[];
}
