import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { BettingHistory } from './betting-history.entity';

@Entity('games')
export class Game {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ enum: ['casino', 'betting', 'mini-game', 'tournament'] })
  category: string;

  @Column({ nullable: true })
  imageUrl?: string;

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  minBet: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, nullable: true })
  maxBet?: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  houseEdge: number;

  @Column({ type: 'integer', default: 0 })
  totalPlays: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  totalBetAmount: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  totalPayoutAmount: number;

  @Column({ default: true })
  isActive: boolean;

  @Column({ type: 'integer', default: 0 })
  rtp: number; // Return to Player percentage

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => BettingHistory, (history) => history.game)
  bettingHistories: BettingHistory[];
}
