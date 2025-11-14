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
import { Bonus } from './bonus.entity';

export enum UserBonusStatus {
  ACTIVE = 'active',
  USED = 'used',
  EXPIRED = 'expired',
  CANCELLED = 'cancelled',
}

@Entity('user_bonuses')
export class UserBonus {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, user => user.userBonuses)
  @JoinColumn()
  user: User;

  @Column({ type: 'uuid' })
  userId: string;

  @ManyToOne(() => Bonus, bonus => bonus.userBonuses)
  @JoinColumn()
  bonus: Bonus;

  @Column({ type: 'uuid' })
  bonusId: string;

  @Column({ type: 'enum', enum: UserBonusStatus, default: UserBonusStatus.ACTIVE })
  status: UserBonusStatus;

  @Column({ type: 'decimal', precision: 18, scale: 8 })
  amount: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  amountUsed: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  amountRemaining: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  wageringRequirement: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  wageringProgress: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  wageringRemaining: number;

  @Column({ type: 'date' })
  issuedAt: Date;

  @Column({ type: 'date', nullable: true })
  expiresAt: Date;

  @Column({ nullable: true })
  usedAt: Date;

  @Column({ nullable: true })
  expiredAt: Date;

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
