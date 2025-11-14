import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Transaction } from '../../transactions/entities/transaction.entity';

@Entity('wallets')
export class Wallet {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => User, user => user.wallet, { onDelete: 'CASCADE' })
  @JoinColumn()
  user: User;

  @Column({ type: 'uuid' })
  userId: string;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  balance: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  bonusBalance: number;

  @Column({ nullable: true })
  tonAddress: string;

  @Column({ nullable: true })
  tonPublicKey: string;

  @Column({ nullable: true })
  tonPrivateKey: string;

  @Column({ default: false })
  isActive: boolean;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  totalDeposits: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  totalWithdrawals: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  totalBets: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  totalWinnings: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  totalBonuses: number;

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Relations
  @OneToMany(() => Transaction, transaction => transaction.wallet)
  transactions: Transaction[];
}
