import {
  Controller,
  Get,
  Post,
  Patch,
  Query,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdminGuard } from '../auth/guards/admin.guard';

@ApiTags('admin')
@Controller('admin')
@UseGuards(JwtAuthGuard, AdminGuard)
@ApiBearerAuth()
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('dashboard')
  @ApiOperation({ summary: 'Get dashboard statistics' })
  @ApiResponse({ status: 200, description: 'Dashboard stats retrieved successfully' })
  getDashboardStats() {
    return this.adminService.getDashboardStats();
  }

  @Get('activity')
  @ApiOperation({ summary: 'Get recent activity' })
  @ApiResponse({ status: 200, description: 'Recent activity retrieved successfully' })
  getRecentActivity(@Query('limit') limit = 10) {
    return this.adminService.getRecentActivity(parseInt(limit.toString()));
  }

  @Get('financial')
  @ApiOperation({ summary: 'Get financial overview' })
  @ApiResponse({ status: 200, description: 'Financial overview retrieved successfully' })
  getFinancialOverview(
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    const filters: any = {};
    if (startDate) filters.startDate = new Date(startDate);
    if (endDate) filters.endDate = new Date(endDate);

    return this.adminService.getFinancialOverview(
      filters.startDate,
      filters.endDate,
    );
  }

  @Get('user/:userId/activity')
  @ApiOperation({ summary: 'Get user activity report' })
  @ApiResponse({ status: 200, description: 'User activity report retrieved successfully' })
  getUserActivityReport(
    @Param('userId') userId: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    const filters: any = {};
    if (startDate) filters.startDate = new Date(startDate);
    if (endDate) filters.endDate = new Date(endDate);

    return this.adminService.getUserActivityReport(userId, filters.startDate, filters.endDate);
  }

  @Get('health')
  @ApiOperation({ summary: 'Get system health status' })
  @ApiResponse({ status: 200, description: 'System health retrieved successfully' })
  getSystemHealth() {
    return this.adminService.getSystemHealth();
  }

  @Get('export/:type')
  @ApiOperation({ summary: 'Export data' })
  @ApiResponse({ status: 200, description: 'Data exported successfully' })
  exportData(
    @Param('type') type: 'users' | 'transactions' | 'bets' | 'games',
    @Query('format') format: 'csv' | 'json' | 'xlsx' = 'csv',
    @Query() filters?: any,
  ) {
    return this.adminService.exportData(type, format, filters);
  }

  @Patch('user/:userId/manage')
  @ApiOperation({ summary: 'Manage user account' })
  @ApiResponse({ status: 200, description: 'User managed successfully' })
  manageUser(
    @Param('userId') userId: string,
    @Body('action') action: 'suspend' | 'activate' | 'ban' | 'reset_password' | 'verify_kyc',
    @Body('reason') reason?: string,
  ) {
    return this.adminService.manageUser(userId, action, reason);
  }

  @Get('analytics')
  @ApiOperation({ summary: 'Get analytics data' })
  @ApiResponse({ status: 200, description: 'Analytics data retrieved successfully' })
  getAnalyticsData(
    @Query('period') period: 'hour' | 'day' | 'week' | 'month' = 'day',
    @Query('metric') metric: 'revenue' | 'users' | 'bets' | 'transactions' = 'revenue',
  ) {
    return this.adminService.getAnalyticsData(period, metric);
  }
}
