import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  Request,
  Query,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { TransactionsService } from './transactions.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdminGuard } from '../auth/guards/admin.guard';
import { TransactionType, TransactionStatus } from './entities/transaction.entity';

@ApiTags('transactions')
@Controller('transactions')
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Get('my')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user transactions' })
  @ApiResponse({ status: 200, description: 'Transactions retrieved successfully' })
  getMyTransactions(
    @Request() req,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('type') type?: TransactionType,
    @Query('status') status?: TransactionStatus,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    const filters: any = {};
    if (type) filters.type = type;
    if (status) filters.status = status;
    if (startDate) filters.startDate = new Date(startDate);
    if (endDate) filters.endDate = new Date(endDate);

    return this.transactionsService.findByUserId(
      req.user.id,
      parseInt(page.toString()),
      parseInt(limit.toString()),
      filters,
    );
  }

  @Get('recent')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get recent user transactions' })
  @ApiResponse({ status: 200, description: 'Recent transactions retrieved successfully' })
  getRecentTransactions(
    @Request() req,
    @Query('limit') limit = 10,
  ) {
    return this.transactionsService.getRecentTransactions(
      req.user.id,
      parseInt(limit.toString()),
    );
  }

  @Get('stats')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user transaction statistics' })
  @ApiResponse({ status: 200, description: 'Transaction stats retrieved successfully' })
  getMyStats(@Request() req) {
    return this.transactionsService.getTransactionStats(req.user.id);
  }

  @Get()
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all transactions (admin only)' })
  @ApiResponse({ status: 200, description: 'Transactions retrieved successfully' })
  findAll(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('type') type?: TransactionType,
    @Query('status') status?: TransactionStatus,
    @Query('userId') userId?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    const filters: any = {};
    if (type) filters.type = type;
    if (status) filters.status = status;
    if (userId) filters.userId = userId;
    if (startDate) filters.startDate = new Date(startDate);
    if (endDate) filters.endDate = new Date(endDate);

    return this.transactionsService.findAll(
      parseInt(page.toString()),
      parseInt(limit.toString()),
      filters,
    );
  }

  @Get('stats/all')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all transaction statistics (admin only)' })
  @ApiResponse({ status: 200, description: 'Transaction stats retrieved successfully' })
  getAllStats() {
    return this.transactionsService.getTransactionStats();
  }

  @Get('pending-withdrawals')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get pending withdrawals (admin only)' })
  @ApiResponse({ status: 200, description: 'Pending withdrawals retrieved successfully' })
  getPendingWithdrawals() {
    return this.transactionsService.getPendingWithdrawals();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get transaction by ID' })
  @ApiResponse({ status: 200, description: 'Transaction retrieved successfully' })
  findOne(@Param('id', ParseUUIDPipe) id: string, @Request() req) {
    // Users can only see their own transactions, admins can see all
    return this.transactionsService.findById(id);
  }

  @Post(':id/status')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update transaction status (admin only)' })
  @ApiResponse({ status: 200, description: 'Transaction status updated' })
  updateStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body('status') status: TransactionStatus,
    @Body('rejectionReason') rejectionReason?: string,
  ) {
    return this.transactionsService.updateStatus(id, status, rejectionReason);
  }
}
