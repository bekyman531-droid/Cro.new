import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database.service';
import { Wallet, Prisma } from '@prisma/client';

@Injectable()
export class WalletRepository {
  constructor(private readonly database: DatabaseService) {}

  async create(data: Prisma.WalletCreateInput): Promise<Wallet> {
    return this.database.wallet.create({ data });
  }

  async findById(id: string): Promise<Wallet | null> {
    return this.database.wallet.findUnique({ where: { id } });
  }

  async findByUserId(userId: string): Promise<Wallet | null> {
    return this.database.wallet.findUnique({ where: { userId } });
  }

  async update(id: string, data: Prisma.WalletUpdateInput): Promise<Wallet> {
    return this.database.wallet.update({ where: { id }, data });
  }

  async updateBalance(userId: string, balance: Prisma.Decimal): Promise<Wallet> {
    return this.database.wallet.update({
      where: { userId },
      data: { balance },
    });
  }

  async findMany(params?: {
    skip?: number;
    take?: number;
    where?: Prisma.WalletWhereInput;
    orderBy?: Prisma.WalletOrderByWithRelationInput;
  }): Promise<Wallet[]> {
    return this.database.wallet.findMany(params);
  }
}