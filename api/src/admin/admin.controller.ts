import {
  Controller,
  Post,
  Get,
  Put,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import {
  AdminLoginDto,
  CreateAdminDto,
  UpdateAdminDto,
  AdjustUserWalletDto,
  SuspendUserDto,
  BanUserDto,
} from '../dtos/admin.dto';
import { JwtGuard } from '../common/guards/jwt.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('admin')
export class AdminController {
  constructor(private adminService: AdminService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() loginDto: AdminLoginDto) {
    return this.adminService.adminLogin(loginDto);
  }

  @Post('create')
  @Roles('super_admin')
  @UseGuards(JwtGuard, RolesGuard)
  @HttpCode(HttpStatus.CREATED)
  async createAdmin(@Request() req, @Body() createAdminDto: CreateAdminDto) {
    return this.adminService.createAdmin(createAdminDto, req.user.id);
  }

  @Get()
  @Roles('admin', 'super_admin')
  @UseGuards(JwtGuard, RolesGuard)
  async getAllAdmins(
    @Query('limit') limit: number = 20,
    @Query('offset') offset: number = 0,
  ) {
    return this.adminService.getAllAdmins(limit, offset);
  }

  @Get(':id')
  @UseGuards(JwtGuard)
  async getAdminById(@Param('id') id: string) {
    return this.adminService.getAdminById(id);
  }

  @Put(':id')
  @Roles('super_admin')
  @UseGuards(JwtGuard, RolesGuard)
  async updateAdmin(@Param('id') id: string, @Body() updateAdminDto: UpdateAdminDto) {
    return this.adminService.updateAdmin(id, updateAdminDto);
  }

  @Post('users/:userId/suspend')
  @Roles('admin', 'super_admin')
  @UseGuards(JwtGuard, RolesGuard)
  @HttpCode(HttpStatus.OK)
  async suspendUser(
    @Request() req,
    @Param('userId') userId: string,
    @Body() suspendUserDto: SuspendUserDto,
  ) {
    const ipAddress = req.ip;
    return this.adminService.suspendUser(userId, suspendUserDto, req.user.id, ipAddress);
  }

  @Post('users/:userId/ban')
  @Roles('super_admin')
  @UseGuards(JwtGuard, RolesGuard)
  @HttpCode(HttpStatus.OK)
  async banUser(@Request() req, @Param('userId') userId: string, @Body() banUserDto: BanUserDto) {
    const ipAddress = req.ip;
    return this.adminService.banUser(userId, banUserDto, req.user.id, ipAddress);
  }

  @Post('users/wallet/adjust')
  @Roles('admin', 'super_admin')
  @UseGuards(JwtGuard, RolesGuard)
  @HttpCode(HttpStatus.OK)
  async adjustUserWallet(@Request() req, @Body() adjustDto: AdjustUserWalletDto) {
    const ipAddress = req.ip;
    return this.adminService.adjustUserWallet(adjustDto, req.user.id, ipAddress);
  }

  @Get('audit-logs')
  @Roles('admin', 'super_admin')
  @UseGuards(JwtGuard, RolesGuard)
  async getAuditLogs(@Query('limit') limit: number = 50, @Query('offset') offset: number = 0) {
    return this.adminService.getAuditLogs(limit, offset);
  }

  @Get('audit-logs/:userId')
  @Roles('admin', 'super_admin')
  @UseGuards(JwtGuard, RolesGuard)
  async getUserAuditLogs(
    @Param('userId') userId: string,
    @Query('limit') limit: number = 50,
    @Query('offset') offset: number = 0,
  ) {
    return this.adminService.getUserAuditLogs(userId, limit, offset);
  }
}
