import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  OneToMany,
  BeforeInsert,
  BeforeUpdate,
} from 'typeorm';
import { Exclude } from 'class-transformer';
import * as bcrypt from 'bcryptjs';
import { Wallet } from './wallet.entity';
import { BettingHistory } from './betting-history.entity';
import { Referral } from './referral.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column({ unique: true })
  username: string;

  @Column()
  @Exclude()
  password: string;

  @Column({ nullable: true })
  firstName?: string;

  @Column({ nullable: true })
  lastName?: string;

  @Column({ default: 'active', enum: ['active', 'inactive', 'suspended', 'banned'] })
  status: string;

  @Column({ type: 'boolean', default: false })
  emailVerified: boolean;

  @Column({ nullable: true })
  verificationToken?: string;

  @Column({ nullable: true })
  lastLogin?: Date;

  @Column({ type: 'integer', default: 0 })
  loginAttempts: number;

  @Column({ nullable: true })
  lockUntil?: Date;

  @Column({ nullable: true })
  referralCode?: string;

  @Column({ nullable: true })
  referredById?: string;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  totalEarnings: number;

  @Column({ type: 'integer', default: 0 })
  level: number;

  @Column({ type: 'integer', default: 0 })
  experience: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToOne(() => Wallet, (wallet) => wallet.user, { eager: true })
  wallet: Wallet;

  @OneToMany(() => BettingHistory, (history) => history.user)
  bettingHistories: BettingHistory[];

  @OneToMany(() => Referral, (referral) => referral.referrer)
  referrals: Referral[];

  @BeforeInsert()
  @BeforeUpdate()
  async hashPassword() {
    if (this.password && !this.password.startsWith('$2a$') && !this.password.startsWith('$2b$')) {
      const salt = await bcrypt.genSalt(10);
      this.password = await bcrypt.hash(this.password, salt);
    }
  }

  async validatePassword(password: string): Promise<boolean> {
    return bcrypt.compare(password, this.password);
  }
}
