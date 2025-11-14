import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Wallet } from './entities/wallet.entity';
import { User } from '../users/entities/user.entity';
import { TransactionService } from '../transactions/transactions.service';
import { TransactionType, TransactionStatus } from '../transactions/entities/transaction.entity';
import * as TonWeb from 'tonweb';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class WalletService {
  constructor(
    @InjectRepository(Wallet)
    private walletsRepository: Repository<Wallet>,
    private transactionService: TransactionService,
    private configService: ConfigService,
  ) {}

  async createForUser(user: User): Promise<Wallet> {
    const existingWallet = await this.findByUserId(user.id);
    if (existingWallet) {
      return existingWallet;
    }

    // Generate TON wallet
    const tonweb = new TonWeb();
    const keyPair = tonweb.utils.newKeyPair();
    const wallet = tonweb.wallet.create({
      publicKey: keyPair.publicKey,
    });

    const address = await wallet.getAddress();

    const newWallet = this.walletsRepository.create({
      userId: user.id,
      tonAddress: address.toString(),
      tonPublicKey: keyPair.publicKey.toString('hex'),
      tonPrivateKey: keyPair.secretKey.toString('hex'),
      isActive: true,
    });

    return this.walletsRepository.save(newWallet);
  }

  async findByUserId(userId: string): Promise<Wallet> {
    return this.walletsRepository.findOne({
      where: { userId },
      relations: ['transactions'],
    });
  }

  async findById(id: string): Promise<Wallet> {
    return this.walletsRepository.findOne({
      where: { id },
      relations: ['user', 'transactions'],
    });
  }

  async getBalance(userId: string): Promise<{ balance: number; bonusBalance: number }> {
    const wallet = await this.findByUserId(userId);
    if (!wallet) {
      throw new NotFoundException('Wallet not found');
    }

    return {
      balance: parseFloat(wallet.balance.toString()),
      bonusBalance: parseFloat(wallet.bonusBalance.toString()),
    };
  }

  async updateBalance(
    userId: string,
    amount: number,
    type: 'deposit' | 'withdrawal' | 'bet' | 'win' | 'bonus',
    description?: string,
  ): Promise<Wallet> {
    const wallet = await this.findByUserId(userId);
    if (!wallet) {
      throw new NotFoundException('Wallet not found');
    }

    const oldBalance = parseFloat(wallet.balance.toString());
    const oldBonusBalance = parseFloat(wallet.bonusBalance.toString());

    if (type === 'bonus') {
      wallet.bonusBalance = parseFloat(wallet.bonusBalance.toString()) + amount;
    } else {
      if (type === 'withdrawal' || type === 'bet') {
        if (parseFloat(wallet.balance.toString()) < amount) {
          throw new BadRequestException('Insufficient balance');
        }
        wallet.balance = parseFloat(wallet.balance.toString()) - amount;
      } else {
        wallet.balance = parseFloat(wallet.balance.toString()) + amount;
      }
    }

    await this.walletsRepository.save(wallet);

    // Update totals
    if (type === 'deposit') {
      await this.walletsRepository.increment({ id: wallet.id }, 'totalDeposits', amount);
    } else if (type === 'withdrawal') {
      await this.walletsRepository.increment({ id: wallet.id }, 'totalWithdrawals', amount);
    } else if (type === 'bet') {
      await this.walletsRepository.increment({ id: wallet.id }, 'totalBets', amount);
    } else if (type === 'win') {
      await this.walletsRepository.increment({ id: wallet.id }, 'totalWinnings', amount);
    } else if (type === 'bonus') {
      await this.walletsRepository.increment({ id: wallet.id }, 'totalBonuses', amount);
    }

    // Create transaction record
    await this.transactionService.create({
      walletId: wallet.id,
      userId,
      type: type === 'deposit' ? TransactionType.DEPOSIT :
            type === 'withdrawal' ? TransactionType.WITHDRAWAL :
            type === 'bet' ? TransactionType.BET :
            type === 'win' ? TransactionType.WIN :
            TransactionType.BONUS,
      amount,
      status: TransactionStatus.COMPLETED,
      description,
      balance: parseFloat(wallet.balance.toString()),
      bonusBalance: parseFloat(wallet.bonusBalance.toString()),
    });

    return wallet;
  }

  async processDeposit(
    userId: string,
    amount: number,
    transactionHash: string,
    description?: string,
  ): Promise<Transaction> {
    const wallet = await this.findByUserId(userId);
    if (!wallet) {
      throw new NotFoundException('Wallet not found');
    }

    // Create pending transaction
    const transaction = await this.transactionService.create({
      walletId: wallet.id,
      userId,
      type: TransactionType.DEPOSIT,
      amount,
      status: TransactionStatus.PENDING,
      transactionHash,
      description,
      balance: parseFloat(wallet.balance.toString()),
      bonusBalance: parseFloat(wallet.bonusBalance.toString()),
    });

    // In production, you would verify the transaction on the TON blockchain here
    // For now, we'll simulate confirmation
    setTimeout(async () => {
      await this.transactionService.updateStatus(transaction.id, TransactionStatus.CONFIRMED);
      await this.updateBalance(userId, amount, 'deposit', description);
    }, 30000); // Simulate 30 second confirmation time

    return transaction;
  }

  async requestWithdrawal(
    userId: string,
    amount: number,
    toAddress: string,
    description?: string,
  ): Promise<Transaction> {
    const wallet = await this.findByUserId(userId);
    if (!wallet) {
      throw new NotFoundException('Wallet not found');
    }

    const minWithdrawal = parseFloat(this.configService.get('MIN_WITHDRAWAL') || '20');
    if (amount < minWithdrawal) {
      throw new BadRequestException(`Minimum withdrawal amount is $${minWithdrawal}`);
    }

    if (parseFloat(wallet.balance.toString()) < amount) {
      throw new BadRequestException('Insufficient balance');
    }

    // Create pending withdrawal
    const transaction = await this.transactionService.create({
      walletId: wallet.id,
      userId,
      type: TransactionType.WITHDRAWAL,
      amount: -amount,
      status: TransactionStatus.PENDING,
      description,
      balance: parseFloat(wallet.balance.toString()),
      bonusBalance: parseFloat(wallet.bonusBalance.toString()),
      metadata: { toAddress },
    });

    return transaction;
  }

  async approveWithdrawal(transactionId: string): Promise<Transaction> {
    const transaction = await this.transactionService.findById(transactionId);
    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }

    if (transaction.type !== TransactionType.WITHDRAWAL) {
      throw new BadRequestException('Not a withdrawal transaction');
    }

    // Update transaction status to approved
    await this.transactionService.updateStatus(transactionId, TransactionStatus.APPROVED);

    // Process withdrawal on TON blockchain
    // In production, you would send the actual transaction here
    // For now, we'll simulate it
    setTimeout(async () => {
      await this.transactionService.updateStatus(transactionId, TransactionStatus.PAID);
      await this.updateBalance(transaction.userId, Math.abs(transaction.amount), 'withdrawal', transaction.description);
    }, 60000); // Simulate 1 minute processing time

    return transaction;
  }

  async rejectWithdrawal(transactionId: string, reason: string): Promise<Transaction> {
    const transaction = await this.transactionService.findById(transactionId);
    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }

    await this.transactionService.updateStatus(transactionId, TransactionStatus.REJECTED, reason);
    return transaction;
  }

  async getWalletStats(userId: string): Promise<any> {
    const wallet = await this.findByUserId(userId);
    if (!wallet) {
      throw new NotFoundException('Wallet not found');
    }

    return {
      balance: parseFloat(wallet.balance.toString()),
      bonusBalance: parseFloat(wallet.bonusBalance.toString()),
      totalDeposits: parseFloat(wallet.totalDeposits.toString()),
      totalWithdrawals: parseFloat(wallet.totalWithdrawals.toString()),
      totalBets: parseFloat(wallet.totalBets.toString()),
      totalWinnings: parseFloat(wallet.totalWinnings.toString()),
      totalBonuses: parseFloat(wallet.totalBonuses.toString()),
    };
  }

  async getTonAddress(userId: string): Promise<string> {
    const wallet = await this.findByUserId(userId);
    if (!wallet) {
      throw new NotFoundException('Wallet not found');
    }

    return wallet.tonAddress;
  }

  async getAllWallets(page = 1, limit = 10): Promise<{ wallets: Wallet[]; total: number }> {
    const [wallets, total] = await this.walletsRepository
      .createQueryBuilder('wallet')
      .leftJoinAndSelect('wallet.user', 'user')
      .orderBy('wallet.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return { wallets, total };
  }
}
