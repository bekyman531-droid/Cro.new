import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database.service';
import { User, Prisma } from '@prisma/client';

@Injectable()
export class UserRepository {
  constructor(private readonly database: DatabaseService) {}

  async create(data: Prisma.UserCreateInput): Promise<User> {
    return this.database.user.create({ data });
  }

  async findById(id: string): Promise<User | null> {
    return this.database.user.findUnique({ where: { id } });
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.database.user.findUnique({ where: { email } });
  }

  async findByUsername(username: string): Promise<User | null> {
    return this.database.user.findUnique({ where: { username } });
  }

  async update(id: string, data: Prisma.UserUpdateInput): Promise<User> {
    return this.database.user.update({ where: { id }, data });
  }

  async delete(id: string): Promise<User> {
    return this.database.user.delete({ where: { id } });
  }

  async findMany(params?: {
    skip?: number;
    take?: number;
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput;
  }): Promise<User[]> {
    return this.database.user.findMany(params);
  }

  async count(where?: Prisma.UserWhereInput): Promise<number> {
    return this.database.user.count({ where });
  }
}