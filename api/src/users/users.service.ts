import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { UpdateUserDto, UserResponseDto, UserProfileDto } from '../dtos/user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async findById(id: string): Promise<User> {
    const user = await this.usersRepository.findOne({
      where: { id },
      relations: ['wallet'],
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({
      where: { email },
      relations: ['wallet'],
    });
  }

  async updateProfile(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.findById(id);

    // Check if email is being changed and already exists
    if (updateUserDto.email && updateUserDto.email !== user.email) {
      const existingUser = await this.usersRepository.findOne({
        where: { email: updateUserDto.email },
      });
      if (existingUser) {
        throw new BadRequestException('Email already exists');
      }
    }

    Object.assign(user, updateUserDto);
    return this.usersRepository.save(user);
  }

  async getUserProfile(id: string): Promise<UserProfileDto> {
    const user = await this.findById(id);

    return {
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        firstName: user.firstName,
        lastName: user.lastName,
        status: user.status,
        emailVerified: user.emailVerified,
        lastLogin: user.lastLogin,
        referralCode: user.referralCode,
        totalEarnings: user.totalEarnings,
        level: user.level,
        experience: user.experience,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
      wallet: {
        balance: user.wallet.balance,
        totalDeposits: user.wallet.totalDeposits,
        totalWithdrawals: user.wallet.totalWithdrawals,
        totalWinnings: user.wallet.totalWinnings,
        totalLosses: user.wallet.totalLosses,
        bonusBalance: user.wallet.bonusBalance,
      },
    };
  }

  async getAllUsers(limit: number = 10, offset: number = 0) {
    const [users, total] = await this.usersRepository.findAndCount({
      take: limit,
      skip: offset,
      order: { createdAt: 'DESC' },
      relations: ['wallet'],
    });

    return {
      data: users,
      total,
      limit,
      offset,
    };
  }

  async updateLevel(userId: string, experience: number): Promise<void> {
    const user = await this.findById(userId);
    user.experience += experience;
    const newLevel = Math.floor(user.experience / 1000) + 1;
    if (newLevel > user.level) {
      user.level = newLevel;
    }
    await this.usersRepository.save(user);
  }
}
