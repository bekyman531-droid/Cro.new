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

export enum ReferralStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  PAID = 'paid',
  CANCELLED = 'cancelled',
}

@Entity('referrals')
export class Referral {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, user => user.sentReferrals)
  @JoinColumn()
  referrer: User;

  @Column({ type: 'uuid' })
  referrerId: string;

  @ManyToOne(() => User, user => user.receivedReferral)
  @JoinColumn()
  referredUser: User;

  @Column({ type: 'uuid', nullable: true })
  referredUserId: string;

  @Column({ unique: true })
  referralCode: string;

  @Column({ type: 'enum', enum: ReferralStatus, default: ReferralStatus.PENDING })
  status: ReferralStatus;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  bonusAmount: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  minDepositRequirement: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  referredUserDeposits: number;

  @Column({ nullable: true })
  referredUserEmail: string;

  @Column({ nullable: true })
  referredUserPhone: string;

  @Column({ nullable: true })
  completedAt: Date;

  @Column({ nullable: true })
  paidAt: Date;

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
