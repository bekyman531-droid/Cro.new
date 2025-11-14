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
import { Game } from './game.entity';

export enum SessionStatus {
  ACTIVE = 'active',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

@Entity('game_sessions')
export class GameSession {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, user => user.gameSessions)
  @JoinColumn()
  user: User;

  @Column({ type: 'uuid' })
  userId: string;

  @ManyToOne(() => Game, game => game.sessions)
  @JoinColumn()
  game: Game;

  @Column({ type: 'uuid' })
  gameId: string;

  @Column({ type: 'enum', enum: SessionStatus, default: SessionStatus.ACTIVE })
  status: SessionStatus;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  betAmount: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  winAmount: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  netResult: number;

  @Column({ type: 'jsonb', nullable: true })
  gameData: Record<string, any>;

  @Column({ type: 'jsonb', nullable: true })
  result: Record<string, any>;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  multiplier: number;

  @Column({ type: 'jsonb', nullable: true })
  betDetails: Record<string, any>;

  @Column({ type: 'decimal', precision: 18, scale: 8 })
  balance: number;

  @Column({ nullable: true })
  startedAt: Date;

  @Column({ nullable: true })
  completedAt: Date;

  @Column({ type: 'decimal', precision: 3, scale: 3, nullable: true })
  duration: number; // Duration in seconds

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
