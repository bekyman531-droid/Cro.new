import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';
import { Transaction } from './transaction.entity';

@Entity('wallets')
export class Wallet {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  balance: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  totalDeposits: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  totalWithdrawals: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  totalWinnings: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  totalLosses: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, default: 0 })
  bonusBalance: number;

  @Column({ type: 'integer', default: 0 })
  transactionCount: number;

  @Column({ default: 'active', enum: ['active', 'frozen', 'disabled'] })
  status: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToOne(() => User, (user) => user.wallet, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @OneToMany(() => Transaction, (transaction) => transaction.wallet)
  transactions: Transaction[];
}
