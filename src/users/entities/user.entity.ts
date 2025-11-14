import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  OneToMany,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Wallet } from '../../wallet/entities/wallet.entity';
import { Bet } from '../../betting/entities/bet.entity';
import { GameSession } from '../../games/entities/game-session.entity';
import { Notification } from '../../notifications/entities/notification.entity';
import { Referral } from '../../referrals/entities/referral.entity';
import { UserBonus } from '../../bonuses/entities/user-bonus.entity';
import { KycDocument } from '../../kyc/entities/kyc-document.entity';

export enum UserRole {
  USER = 'user',
  ADMIN = 'admin',
}

export enum KycStatus {
  PENDING = 'pending',
  VERIFIED = 'verified',
  REJECTED = 'rejected',
}

export enum UserStatus {
  ACTIVE = 'active',
  SUSPENDED = 'suspended',
  BANNED = 'banned',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column({ select: false })
  password: string;

  @Column({ nullable: true })
  phoneNumber: string;

  @Column({ nullable: true })
  firstName: string;

  @Column({ nullable: true })
  lastName: string;

  @Column({ nullable: true })
  avatar: string;

  @Column({ nullable: true })
  dateOfBirth: Date;

  @Column({ nullable: true })
  country: string;

  @Column({ default: UserRole.USER })
  role: UserRole;

  @Column({ default: KycStatus.PENDING })
  kycStatus: KycStatus;

  @Column({ default: UserStatus.ACTIVE })
  status: UserStatus;

  @Column({ nullable: true })
  googleId: string;

  @Column({ nullable: true })
  facebookId: string;

  @Column({ default: false })
  isEmailVerified: boolean;

  @Column({ default: false })
  isPhoneVerified: boolean;

  @Column({ nullable: true })
  emailVerificationToken: string;

  @Column({ nullable: true })
  phoneVerificationCode: string;

  @Column({ nullable: true })
  passwordResetToken: string;

  @Column({ nullable: true })
  lastLoginAt: Date;

  @Column({ nullable: true })
  referredBy: string;

  @Column({ default: 0 })
  referralCount: number;

  @Column({ default: 0 })
  totalDeposits: number;

  @Column({ default: 0 })
  totalWithdrawals: number;

  @Column({ default: 0 })
  totalBets: number;

  @Column({ default: 0 })
  totalWinnings: number;

  @Column({ type: 'jsonb', nullable: true })
  preferences: Record<string, any>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @OneToOne(() => Wallet, wallet => wallet.user)
  wallet: Wallet;

  @OneToMany(() => Bet, bet => bet.user)
  bets: Bet[];

  @OneToMany(() => GameSession, session => session.user)
  gameSessions: GameSession[];

  @OneToMany(() => Notification, notification => notification.user)
  notifications: Notification[];

  @OneToMany(() => Referral, referral => referral.referrer)
  sentReferrals: Referral[];

  @ManyToOne(() => Referral, referral => referral.referredUser)
  receivedReferral: Referral;

  @OneToMany(() => UserBonus, userBonus => userBonus.user)
  userBonuses: UserBonus[];

  @OneToMany(() => KycDocument, kycDoc => kycDoc.user)
  kycDocuments: KycDocument[];
}
