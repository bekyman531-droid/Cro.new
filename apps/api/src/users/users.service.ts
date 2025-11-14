import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole, KycStatus, UserStatus } from './entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(userData: Partial<User>): Promise<User> {
    const existingUser = await this.usersRepository.findOne({
      where: [
        { email: userData.email },
        { phoneNumber: userData.phoneNumber },
      ],
    });

    if (existingUser) {
      throw new ConflictException('User with this email or phone already exists');
    }

    if (userData.password) {
      userData.password = await bcrypt.hash(userData.password, 10);
    }

    const user = this.usersRepository.create(userData);
    return this.usersRepository.save(user);
  }

  async findByEmail(email: string): Promise<User> {
    return this.usersRepository.findOne({
      where: { email },
      relations: ['wallet'],
    });
  }

  async findByPhone(phoneNumber: string): Promise<User> {
    return this.usersRepository.findOne({
      where: { phoneNumber },
      relations: ['wallet'],
    });
  }

  async findById(id: string): Promise<User> {
    return this.usersRepository.findOne({
      where: { id },
      relations: ['wallet', 'kycDocuments'],
    });
  }

  async findByGoogleId(googleId: string): Promise<User> {
    return this.usersRepository.findOne({
      where: { googleId },
      relations: ['wallet'],
    });
  }

  async findByFacebookId(facebookId: string): Promise<User> {
    return this.usersRepository.findOne({
      where: { facebookId },
      relations: ['wallet'],
    });
  }

  async update(id: string, updateData: Partial<User>): Promise<User> {
    if (updateData.password) {
      updateData.password = await bcrypt.hash(updateData.password, 10);
    }

    await this.usersRepository.update(id, updateData);
    return this.findById(id);
  }

  async updateKycStatus(id: string, status: KycStatus): Promise<User> {
    await this.usersRepository.update(id, { kycStatus: status });
    return this.findById(id);
  }

  async updateStatus(id: string, status: UserStatus): Promise<User> {
    await this.usersRepository.update(id, { status });
    return this.findById(id);
  }

  async updateLastLogin(id: string): Promise<void> {
    await this.usersRepository.update(id, { lastLoginAt: new Date() });
  }

  async verifyEmail(id: string): Promise<User> {
    await this.usersRepository.update(id, {
      isEmailVerified: true,
      emailVerificationToken: null,
    });
    return this.findById(id);
  }

  async verifyPhone(id: string): Promise<User> {
    await this.usersRepository.update(id, {
      isPhoneVerified: true,
      phoneVerificationCode: null,
    });
    return this.findById(id);
  }

  async incrementReferralCount(id: string): Promise<void> {
    await this.usersRepository.increment({ id }, 'referralCount', 1);
  }

  async updateTotals(id: string, totals: Partial<{
    totalDeposits: number;
    totalWithdrawals: number;
    totalBets: number;
    totalWinnings: number;
  }>): Promise<void> {
    await this.usersRepository.update(id, totals);
  }

  async findAll(page = 1, limit = 10, filters?: any): Promise<{ users: User[]; total: number }> {
    const queryBuilder = this.usersRepository
      .createQueryBuilder('user')
      .leftJoinAndSelect('user.wallet', 'wallet')
      .orderBy('user.createdAt', 'DESC');

    if (filters?.status) {
      queryBuilder.andWhere('user.status = :status', { status: filters.status });
    }

    if (filters?.kycStatus) {
      queryBuilder.andWhere('user.kycStatus = :kycStatus', { kycStatus: filters.kycStatus });
    }

    if (filters?.role) {
      queryBuilder.andWhere('user.role = :role', { role: filters.role });
    }

    if (filters?.search) {
      queryBuilder.andWhere(
        '(user.email ILIKE :search OR user.firstName ILIKE :search OR user.lastName ILIKE :search OR user.phoneNumber ILIKE :search)',
        { search: `%${filters.search}%` }
      );
    }

    const [users, total] = await queryBuilder
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return { users, total };
  }

  async getStats(): Promise<any> {
    const totalUsers = await this.usersRepository.count();
    const activeUsers = await this.usersRepository.count({ where: { status: UserStatus.ACTIVE } });
    const verifiedUsers = await this.usersRepository.count({ where: { kycStatus: KycStatus.VERIFIED } });
    const totalDeposits = await this.usersRepository
      .createQueryBuilder('user')
      .select('SUM(user.totalDeposits)', 'sum')
      .getRawOne();

    return {
      totalUsers,
      activeUsers,
      verifiedUsers,
      totalDeposits: parseFloat(totalDeposits.sum) || 0,
    };
  }

  async findByEmailVerificationToken(token: string): Promise<User> {
    return this.usersRepository.findOne({
      where: { emailVerificationToken: token },
    });
  }

  async findByPasswordResetToken(token: string): Promise<User> {
    return this.usersRepository.findOne({
      where: { passwordResetToken: token },
    });
  }

  async remove(id: string): Promise<void> {
    await this.usersRepository.delete(id);
  }
}
