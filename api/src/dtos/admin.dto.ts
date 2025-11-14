import { IsString, IsEmail, IsOptional, IsEnum, IsArray, MinLength } from 'class-validator';

export enum AdminRole {
  SUPER_ADMIN = 'super_admin',
  ADMIN = 'admin',
  MODERATOR = 'moderator',
}

export class AdminLoginDto {
  @IsString()
  identifier: string; // email or username

  @IsString()
  password: string;
}

export class CreateAdminDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(3)
  username: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsOptional()
  @IsString()
  firstName?: string;

  @IsOptional()
  @IsString()
  lastName?: string;

  @IsEnum(AdminRole)
  role: AdminRole;

  @IsOptional()
  @IsArray()
  permissions?: string[];
}

export class UpdateAdminDto {
  @IsOptional()
  @IsString()
  firstName?: string;

  @IsOptional()
  @IsString()
  lastName?: string;

  @IsOptional()
  @IsEnum(AdminRole)
  role?: AdminRole;

  @IsOptional()
  @IsArray()
  permissions?: string[];
}

export class AdminResponseDto {
  id: string;
  email: string;
  username: string;
  firstName?: string;
  lastName?: string;
  role: string;
  permissions: string[];
  status: string;
  lastLogin?: Date;
  twoFactorEnabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export class AdjustUserWalletDto {
  @IsString()
  userId: string;

  @IsString()
  type: string; // 'add' or 'subtract'

  @IsString()
  amount: string; // Use string for precision

  @IsOptional()
  @IsString()
  reason?: string;
}

export class SuspendUserDto {
  @IsString()
  reason: string;
}

export class BanUserDto {
  @IsString()
  reason: string;

  @IsOptional()
  banDurationDays?: number;
}

export class AdminAuditLogResponseDto {
  id: string;
  adminId: string;
  action: string;
  details?: string;
  changes?: string;
  targetUserId?: string;
  targetResourceId?: string;
  ipAddress?: string;
  createdAt: Date;
}
