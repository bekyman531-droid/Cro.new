import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Wallet } from '../entities/wallet.entity';
import { Transaction } from '../entities/transaction.entity';
import { WalletResponseDto, TransactionResponseDto } from '../dtos/wallet.dto';

@Injectable()
export class WalletsService {
  constructor(
    @InjectRepository(Wallet)
    private walletsRepository: Repository<Wallet>,
    @InjectRepository(Transaction)
    private transactionsRepository: Repository<Transaction>,
  ) {}

  async getWalletByUserId(userId: string): Promise<Wallet> {
    const wallet = await this.walletsRepository.findOne({
      where: { userId },
      relations: ['transactions'],
    });

    if (!wallet) {
      throw new NotFoundException('Wallet not found');
    }

    return wallet;
  }

  async deposit(userId: string, amount: number, description?: string): Promise<Transaction> {
    if (amount <= 0) {
      throw new BadRequestException('Deposit amount must be greater than 0');
    }

    const wallet = await this.getWalletByUserId(userId);

    const balanceBefore = wallet.balance;
    wallet.balance += amount;
    wallet.totalDeposits += amount;
    wallet.transactionCount += 1;

    await this.walletsRepository.save(wallet);

    const transaction = this.transactionsRepository.create({
      walletId: wallet.id,
      type: 'deposit',
      amount,
      balanceBefore,
      balanceAfter: wallet.balance,
      description: description || 'User deposit',
      status: 'completed',
    });

    return this.transactionsRepository.save(transaction);
  }

  async withdraw(userId: string, amount: number, description?: string): Promise<Transaction> {
    if (amount <= 0) {
      throw new BadRequestException('Withdrawal amount must be greater than 0');
    }

    const wallet = await this.getWalletByUserId(userId);

    if (wallet.balance < amount) {
      throw new BadRequestException('Insufficient balance for withdrawal');
    }

    const balanceBefore = wallet.balance;
    wallet.balance -= amount;
    wallet.totalWithdrawals += amount;
    wallet.transactionCount += 1;

    await this.walletsRepository.save(wallet);

    const transaction = this.transactionsRepository.create({
      walletId: wallet.id,
      type: 'withdrawal',
      amount,
      balanceBefore,
      balanceAfter: wallet.balance,
      description: description || 'User withdrawal',
      status: 'completed',
    });

    return this.transactionsRepository.save(transaction);
  }

  async processBet(userId: string, amount: number): Promise<Transaction> {
    if (amount <= 0) {
      throw new BadRequestException('Bet amount must be greater than 0');
    }

    const wallet = await this.getWalletByUserId(userId);

    if (wallet.balance < amount) {
      throw new BadRequestException('Insufficient balance to place bet');
    }

    const balanceBefore = wallet.balance;
    wallet.balance -= amount;
    wallet.totalLosses += amount;
    wallet.transactionCount += 1;

    await this.walletsRepository.save(wallet);

    const transaction = this.transactionsRepository.create({
      walletId: wallet.id,
      type: 'bet',
      amount,
      balanceBefore,
      balanceAfter: wallet.balance,
      description: 'Game bet',
      status: 'completed',
    });

    return this.transactionsRepository.save(transaction);
  }

  async processWin(userId: string, winAmount: number): Promise<Transaction> {
    if (winAmount <= 0) {
      throw new BadRequestException('Win amount must be greater than 0');
    }

    const wallet = await this.getWalletByUserId(userId);

    const balanceBefore = wallet.balance;
    wallet.balance += winAmount;
    wallet.totalWinnings += winAmount;
    wallet.transactionCount += 1;

    await this.walletsRepository.save(wallet);

    const transaction = this.transactionsRepository.create({
      walletId: wallet.id,
      type: 'win',
      amount: winAmount,
      balanceBefore,
      balanceAfter: wallet.balance,
      description: 'Game win',
      status: 'completed',
    });

    return this.transactionsRepository.save(transaction);
  }

  async addReferralBonus(userId: string, bonusAmount: number): Promise<Transaction> {
    const wallet = await this.getWalletByUserId(userId);

    const balanceBefore = wallet.balance;
    wallet.balance += bonusAmount;
    wallet.bonusBalance += bonusAmount;
    wallet.transactionCount += 1;

    await this.walletsRepository.save(wallet);

    const transaction = this.transactionsRepository.create({
      walletId: wallet.id,
      type: 'referral_bonus',
      amount: bonusAmount,
      balanceBefore,
      balanceAfter: wallet.balance,
      description: 'Referral bonus',
      status: 'completed',
    });

    return this.transactionsRepository.save(transaction);
  }

  async getTransactionHistory(
    userId: string,
    type?: string,
    status?: string,
    limit: number = 20,
    offset: number = 0,
  ): Promise<{ data: Transaction[]; total: number }> {
    const wallet = await this.getWalletByUserId(userId);

    const query = this.transactionsRepository
      .createQueryBuilder('transaction')
      .where('transaction.walletId = :walletId', { walletId: wallet.id });

    if (type) {
      query.andWhere('transaction.type = :type', { type });
    }

    if (status) {
      query.andWhere('transaction.status = :status', { status });
    }

    const [transactions, total] = await query
      .orderBy('transaction.createdAt', 'DESC')
      .take(limit)
      .skip(offset)
      .getManyAndCount();

    return { data: transactions, total };
  }

  async adjustBalance(userId: string, amount: number, reason: string): Promise<Transaction> {
    const wallet = await this.getWalletByUserId(userId);

    const balanceBefore = wallet.balance;
    wallet.balance += amount;
    wallet.transactionCount += 1;

    await this.walletsRepository.save(wallet);

    const transaction = this.transactionsRepository.create({
      walletId: wallet.id,
      type: 'admin_adjust',
      amount,
      balanceBefore,
      balanceAfter: wallet.balance,
      description: reason,
      status: 'completed',
    });

    return this.transactionsRepository.save(transaction);
  }
}
