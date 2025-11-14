import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Admin } from '../entities/admin.entity';
import { AdminAuditLog } from '../entities/admin-audit-log.entity';
import { User } from '../entities/user.entity';
import { AdminLoginDto, CreateAdminDto, UpdateAdminDto, AdjustUserWalletDto, SuspendUserDto, BanUserDto } from '../dtos/admin.dto';
import { WalletsService } from '../wallets/wallets.service';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Admin)
    private adminsRepository: Repository<Admin>,
    @InjectRepository(AdminAuditLog)
    private auditLogsRepository: Repository<AdminAuditLog>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private jwtService: JwtService,
    private walletsService: WalletsService,
  ) {}

  async adminLogin(loginDto: AdminLoginDto) {
    const admin = await this.adminsRepository.findOne({
      where: [{ email: loginDto.identifier }, { username: loginDto.identifier }],
    });

    if (!admin) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await admin.validatePassword(loginDto.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (admin.status !== 'active') {
      throw new UnauthorizedException(`Admin account is ${admin.status}`);
    }

    admin.lastLogin = new Date();
    await this.adminsRepository.save(admin);

    const accessToken = this.generateAdminToken(admin);

    return {
      id: admin.id,
      email: admin.email,
      username: admin.username,
      role: admin.role,
      accessToken,
    };
  }

  async createAdmin(createAdminDto: CreateAdminDto, createdBy: string): Promise<Admin> {
    // Check if email or username already exists
    const existing = await this.adminsRepository.findOne({
      where: [{ email: createAdminDto.email }, { username: createAdminDto.username }],
    });

    if (existing) {
      throw new ConflictException('Email or username already exists');
    }

    const admin = this.adminsRepository.create({
      ...createAdminDto,
      createdBy,
    });

    return this.adminsRepository.save(admin);
  }

  async getAdminById(id: string): Promise<Admin> {
    const admin = await this.adminsRepository.findOne({
      where: { id },
    });

    if (!admin) {
      throw new NotFoundException('Admin not found');
    }

    return admin;
  }

  async getAllAdmins(limit: number = 20, offset: number = 0) {
    const [admins, total] = await this.adminsRepository.findAndCount({
      take: limit,
      skip: offset,
      order: { createdAt: 'DESC' },
    });

    return { data: admins, total };
  }

  async updateAdmin(id: string, updateAdminDto: UpdateAdminDto): Promise<Admin> {
    const admin = await this.getAdminById(id);
    Object.assign(admin, updateAdminDto);
    return this.adminsRepository.save(admin);
  }

  async suspendUser(
    userId: string,
    suspendUserDto: SuspendUserDto,
    adminId: string,
    ipAddress?: string,
  ): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { id: userId } });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    user.status = 'suspended';
    await this.usersRepository.save(user);

    await this.createAuditLog(adminId, 'SUSPEND_USER', suspendUserDto.reason, userId, ipAddress);

    return user;
  }

  async banUser(
    userId: string,
    banUserDto: BanUserDto,
    adminId: string,
    ipAddress?: string,
  ): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { id: userId } });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    user.status = 'banned';
    if (banUserDto.banDurationDays) {
      const banUntil = new Date();
      banUntil.setDate(banUntil.getDate() + banUserDto.banDurationDays);
      user.lockUntil = banUntil;
    }
    await this.usersRepository.save(user);

    await this.createAuditLog(adminId, 'BAN_USER', banUserDto.reason, userId, ipAddress);

    return user;
  }

  async adjustUserWallet(
    adjustDto: AdjustUserWalletDto,
    adminId: string,
    ipAddress?: string,
  ): Promise<any> {
    const amount = parseFloat(adjustDto.amount);

    if (adjustDto.type === 'add') {
      await this.walletsService.adjustBalance(
        adjustDto.userId,
        amount,
        adjustDto.reason || 'Admin adjustment',
      );
    } else if (adjustDto.type === 'subtract') {
      const user = await this.usersRepository.findOne({ where: { id: adjustDto.userId } });
      if (!user) {
        throw new NotFoundException('User not found');
      }

      await this.walletsService.adjustBalance(
        adjustDto.userId,
        -amount,
        adjustDto.reason || 'Admin adjustment',
      );
    } else {
      throw new BadRequestException('Invalid adjustment type');
    }

    await this.createAuditLog(
      adminId,
      'ADJUST_WALLET',
      `${adjustDto.type} ${adjustDto.amount}`,
      adjustDto.userId,
      ipAddress,
    );

    return { message: 'Wallet adjusted successfully' };
  }

  async getAuditLogs(limit: number = 50, offset: number = 0) {
    const [logs, total] = await this.auditLogsRepository.findAndCount({
      take: limit,
      skip: offset,
      order: { createdAt: 'DESC' },
    });

    return { data: logs, total };
  }

  async getUserAuditLogs(userId: string, limit: number = 50, offset: number = 0) {
    const [logs, total] = await this.auditLogsRepository.findAndCount({
      where: { targetUserId: userId },
      take: limit,
      skip: offset,
      order: { createdAt: 'DESC' },
    });

    return { data: logs, total };
  }

  private async createAuditLog(
    adminId: string,
    action: string,
    details: string,
    targetUserId?: string,
    ipAddress?: string,
  ): Promise<AdminAuditLog> {
    const auditLog = this.auditLogsRepository.create({
      adminId,
      action,
      details,
      targetUserId,
      ipAddress,
    });

    return this.auditLogsRepository.save(auditLog);
  }

  private generateAdminToken(admin: Admin): string {
    const payload = {
      sub: admin.id,
      email: admin.email,
      username: admin.username,
      role: admin.role,
    };

    return this.jwtService.sign(payload);
  }
}
