import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { UserBonus } from './user-bonus.entity';

export enum BonusType {
  WELCOME = 'welcome',
  DEPOSIT = 'deposit',
  DAILY_LOGIN = 'daily_login',
  REFERRAL = 'referral',
  PROMO_CODE = 'promo_code',
  LOYALTY = 'loyalty',
  CASHBACK = 'cashback',
}

export enum BonusStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  EXPIRED = 'expired',
}

@Entity('bonuses')
export class Bonus {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  code: string;

  @Column()
  name: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'enum', enum: BonusType })
  type: BonusType;

  @Column({ type: 'enum', enum: BonusStatus, default: BonusStatus.ACTIVE })
  status: BonusStatus;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  amount: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  percentage: number; // For percentage-based bonuses

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  minDeposit: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  maxBonus: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  wageringRequirement: number; // Multiplier for wagering requirement

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  maxWin: number;

  @Column({ type: 'decimal', precision: 3, scale: 1, default: 0 })
  duration: number; // Duration in days

  @Column({ default: 0 })
  usageLimit: number; // Max number of times it can be used (0 = unlimited)

  @Column({ default: 0 })
  usageCount: number; // Current usage count

  @Column({ default: false })
  isOneTime: boolean;

  @Column({ type: 'date', nullable: true })
  validFrom: Date;

  @Column({ type: 'date', nullable: true })
  validUntil: Date;

  @Column({ type: 'jsonb', nullable: true })
  conditions: Record<string, any>;

  @Column({ type: 'jsonb', nullable: true })
  restrictions: Record<string, any>;

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @OneToMany(() => UserBonus, userBonus => userBonus.bonus)
  userBonuses: UserBonus[];
}
