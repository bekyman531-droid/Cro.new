import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';
import { Game } from './game.entity';

@Entity('betting_histories')
export class BettingHistory {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column()
  gameId: string;

  @Column({ type: 'decimal', precision: 18, scale: 8 })
  betAmount: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, nullable: true })
  winAmount?: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  payout: number;

  @Column({ default: 'pending', enum: ['pending', 'won', 'lost', 'cancelled'] })
  result: string;

  @Column({ type: 'integer', default: 0 })
  multiplier: number;

  @Column({ type: 'text', nullable: true })
  gameData?: string; // JSON data for game-specific information

  @Column({ type: 'text', nullable: true })
  notes?: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => User, (user) => user.bettingHistories, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @ManyToOne(() => Game, (game) => game.bettingHistories, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'gameId' })
  game: Game;
}
