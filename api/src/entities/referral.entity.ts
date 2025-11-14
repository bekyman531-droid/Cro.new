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

@Entity('referrals')
export class Referral {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  referrerId: string;

  @Column()
  referredUserId: string;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  bonusEarned: number;

  @Column({ type: 'integer', default: 0 })
  referredUserBets: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  referredUserTotalBetAmount: number;

  @Column({ default: 'active', enum: ['active', 'inactive', 'revoked'] })
  status: string;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 10 })
  commissionPercentage: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => User, (user) => user.referrals, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'referrerId' })
  referrer: User;
}
