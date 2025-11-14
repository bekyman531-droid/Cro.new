import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transaction, TransactionType, TransactionStatus } from './entities/transaction.entity';

@Injectable()
export class TransactionsService {
  constructor(
    @InjectRepository(Transaction)
    private transactionsRepository: Repository<Transaction>,
  ) {}

  async create(transactionData: Partial<Transaction>): Promise<Transaction> {
    const transaction = this.transactionsRepository.create(transactionData);
    return this.transactionsRepository.save(transaction);
  }

  async findById(id: string): Promise<Transaction> {
    return this.transactionsRepository.findOne({
      where: { id },
      relations: ['user', 'wallet'],
    });
  }

  async findByUserId(
    userId: string,
    page = 1,
    limit = 10,
    filters?: {
      type?: TransactionType;
      status?: TransactionStatus;
      startDate?: Date;
      endDate?: Date;
    },
  ): Promise<{ transactions: Transaction[]; total: number }> {
    const queryBuilder = this.transactionsRepository
      .createQueryBuilder('transaction')
      .leftJoinAndSelect('transaction.wallet', 'wallet')
      .where('transaction.userId = :userId', { userId })
      .orderBy('transaction.createdAt', 'DESC');

    if (filters?.type) {
      queryBuilder.andWhere('transaction.type = :type', { type: filters.type });
    }

    if (filters?.status) {
      queryBuilder.andWhere('transaction.status = :status', { status: filters.status });
    }

    if (filters?.startDate) {
      queryBuilder.andWhere('transaction.createdAt >= :startDate', { startDate: filters.startDate });
    }

    if (filters?.endDate) {
      queryBuilder.andWhere('transaction.createdAt <= :endDate', { endDate: filters.endDate });
    }

    const [transactions, total] = await queryBuilder
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return { transactions, total };
  }

  async updateStatus(id: string, status: TransactionStatus, rejectionReason?: string): Promise<Transaction> {
    const updateData: Partial<Transaction> = {
      status,
      processedAt: new Date(),
    };

    if (rejectionReason) {
      updateData.rejectionReason = rejectionReason;
    }

    await this.transactionsRepository.update(id, updateData);
    return this.findById(id);
  }

  async findAll(
    page = 1,
    limit = 10,
    filters?: {
      type?: TransactionType;
      status?: TransactionStatus;
      userId?: string;
      startDate?: Date;
      endDate?: Date;
    },
  ): Promise<{ transactions: Transaction[]; total: number }> {
    const queryBuilder = this.transactionsRepository
      .createQueryBuilder('transaction')
      .leftJoinAndSelect('transaction.user', 'user')
      .leftJoinAndSelect('transaction.wallet', 'wallet')
      .orderBy('transaction.createdAt', 'DESC');

    if (filters?.type) {
      queryBuilder.andWhere('transaction.type = :type', { type: filters.type });
    }

    if (filters?.status) {
      queryBuilder.andWhere('transaction.status = :status', { status: filters.status });
    }

    if (filters?.userId) {
      queryBuilder.andWhere('transaction.userId = :userId', { userId: filters.userId });
    }

    if (filters?.startDate) {
      queryBuilder.andWhere('transaction.createdAt >= :startDate', { startDate: filters.startDate });
    }

    if (filters?.endDate) {
      queryBuilder.andWhere('transaction.createdAt <= :endDate', { endDate: filters.endDate });
    }

    const [transactions, total] = await queryBuilder
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return { transactions, total };
  }

  async getTransactionStats(userId?: string): Promise<any> {
    const queryBuilder = this.transactionsRepository
      .createQueryBuilder('transaction')
      .select('transaction.type', 'type')
      .addSelect('transaction.status', 'status')
      .addSelect('COUNT(*)', 'count')
      .addSelect('SUM(transaction.amount)', 'total');

    if (userId) {
      queryBuilder.where('transaction.userId = :userId', { userId });
    }

    queryBuilder.groupBy('transaction.type, transaction.status');

    const stats = await queryBuilder.getRawMany();

    const result = {
      totalTransactions: 0,
      totalDeposits: 0,
      totalWithdrawals: 0,
      totalBets: 0,
      totalWinnings: 0,
      totalBonuses: 0,
      pendingTransactions: 0,
      completedTransactions: 0,
    };

    stats.forEach(stat => {
      const count = parseInt(stat.count);
      const total = parseFloat(stat.total) || 0;

      result.totalTransactions += count;

      switch (stat.type) {
        case TransactionType.DEPOSIT:
          result.totalDeposits += total;
          break;
        case TransactionType.WITHDRAWAL:
          result.totalWithdrawals += Math.abs(total);
          break;
        case TransactionType.BET:
          result.totalBets += Math.abs(total);
          break;
        case TransactionType.WIN:
          result.totalWinnings += total;
          break;
        case TransactionType.BONUS:
          result.totalBonuses += total;
          break;
      }

      if (stat.status === TransactionStatus.PENDING) {
        result.pendingTransactions += count;
      } else if (stat.status === TransactionStatus.CONFIRMED || stat.status === TransactionStatus.PAID) {
        result.completedTransactions += count;
      }
    });

    return result;
  }

  async getPendingWithdrawals(): Promise<Transaction[]> {
    return this.transactionsRepository.find({
      where: {
        type: TransactionType.WITHDRAWAL,
        status: TransactionStatus.PENDING,
      },
      relations: ['user', 'wallet'],
      order: { createdAt: 'ASC' },
    });
  }

  async getRecentTransactions(userId: string, limit = 10): Promise<Transaction[]> {
    return this.transactionsRepository.find({
      where: { userId },
      relations: ['wallet'],
      order: { createdAt: 'DESC' },
      take: limit,
    });
  }

  async remove(id: string): Promise<void> {
    await this.transactionsRepository.delete(id);
  }
}
