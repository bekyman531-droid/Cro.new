import { Injectable, BadRequestException, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { Wallet } from '../entities/wallet.entity';
import { Referral } from '../entities/referral.entity';
import { RegisterDto, LoginDto, AuthResponseDto } from '../dtos/auth.dto';
import { CommonUtils } from '../common/utils/common.utils';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Wallet)
    private walletsRepository: Repository<Wallet>,
    @InjectRepository(Referral)
    private referralsRepository: Repository<Referral>,
    private jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto): Promise<AuthResponseDto> {
    // Check if email already exists
    const existingUser = await this.usersRepository.findOne({
      where: [{ email: registerDto.email }, { username: registerDto.username }],
    });

    if (existingUser) {
      throw new ConflictException('Email or username already exists');
    }

    // Create new user
    const user = this.usersRepository.create({
      email: registerDto.email,
      username: registerDto.username,
      password: registerDto.password,
      firstName: registerDto.firstName,
      lastName: registerDto.lastName,
      referralCode: CommonUtils.generateReferralCode(),
    });

    const savedUser = await this.usersRepository.save(user);

    // Create wallet for user
    const wallet = this.walletsRepository.create({
      userId: savedUser.id,
      balance: 0,
    });
    await this.walletsRepository.save(wallet);

    // Handle referral code
    if (registerDto.referralCode) {
      const referrer = await this.usersRepository.findOne({
        where: { referralCode: registerDto.referralCode },
      });

      if (referrer) {
        const referral = this.referralsRepository.create({
          referrerId: referrer.id,
          referredUserId: savedUser.id,
          commissionPercentage: 10,
        });
        await this.referralsRepository.save(referral);
      }
    }

    const accessToken = this.generateAccessToken(savedUser);

    return {
      id: savedUser.id,
      email: savedUser.email,
      username: savedUser.username,
      accessToken,
    };
  }

  async login(loginDto: LoginDto): Promise<AuthResponseDto> {
    // Find user by email or username
    const user = await this.usersRepository.findOne({
      where: [{ email: loginDto.identifier }, { username: loginDto.identifier }],
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Validate password
    const isPasswordValid = await user.validatePassword(loginDto.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Check if user is active
    if (user.status !== 'active') {
      throw new UnauthorizedException(`User account is ${user.status}`);
    }

    // Update last login
    user.lastLogin = new Date();
    user.loginAttempts = 0;
    await this.usersRepository.save(user);

    const accessToken = this.generateAccessToken(user);

    return {
      id: user.id,
      email: user.email,
      username: user.username,
      accessToken,
    };
  }

  async validateUser(id: string): Promise<User> {
    const user = await this.usersRepository.findOne({
      where: { id },
      relations: ['wallet'],
    });

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    return user;
  }

  private generateAccessToken(user: User): string {
    const payload = {
      sub: user.id,
      email: user.email,
      username: user.username,
    };

    return this.jwtService.sign(payload);
  }
}
