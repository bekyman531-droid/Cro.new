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
import { WalletService } from './wallet.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdminGuard } from '../auth/guards/admin.guard';
import { CreateDepositDto } from './dto/create-deposit.dto';
import { CreateWithdrawalDto } from './dto/create-withdrawal.dto';

@ApiTags('wallet')
@Controller('wallet')
export class WalletController {
  constructor(private readonly walletService: WalletService) {}

  @Get('balance')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user wallet balance' })
  @ApiResponse({ status: 200, description: 'Balance retrieved successfully' })
  getBalance(@Request() req) {
    return this.walletService.getBalance(req.user.id);
  }

  @Get('stats')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user wallet statistics' })
  @ApiResponse({ status: 200, description: 'Wallet stats retrieved successfully' })
  getStats(@Request() req) {
    return this.walletService.getWalletStats(req.user.id);
  }

  @Get('ton-address')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user TON wallet address' })
  @ApiResponse({ status: 200, description: 'TON address retrieved successfully' })
  getTonAddress(@Request() req) {
    return this.walletService.getTonAddress(req.user.id);
  }

  @Post('deposit')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Process deposit' })
  @ApiResponse({ status: 201, description: 'Deposit processed successfully' })
  createDeposit(@Request() req, @Body() createDepositDto: CreateDepositDto) {
    return this.walletService.processDeposit(
      req.user.id,
      createDepositDto.amount,
      createDepositDto.transactionHash,
      createDepositDto.description,
    );
  }

  @Post('withdrawal')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Request withdrawal' })
  @ApiResponse({ status: 201, description: 'Withdrawal request created' })
  createWithdrawal(@Request() req, @Body() createWithdrawalDto: CreateWithdrawalDto) {
    return this.walletService.requestWithdrawal(
      req.user.id,
      createWithdrawalDto.amount,
      createWithdrawalDto.toAddress,
      createWithdrawalDto.description,
    );
  }

  @Get('all')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all wallets (admin only)' })
  @ApiResponse({ status: 200, description: 'Wallets retrieved successfully' })
  getAllWallets(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.walletService.getAllWallets(
      parseInt(page.toString()),
      parseInt(limit.toString()),
    );
  }

  @Post('withdrawal/:transactionId/approve')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Approve withdrawal (admin only)' })
  @ApiResponse({ status: 200, description: 'Withdrawal approved' })
  approveWithdrawal(@Param('transactionId', ParseUUIDPipe) transactionId: string) {
    return this.walletService.approveWithdrawal(transactionId);
  }

  @Post('withdrawal/:transactionId/reject')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Reject withdrawal (admin only)' })
  @ApiResponse({ status: 200, description: 'Withdrawal rejected' })
  rejectWithdrawal(
    @Param('transactionId', ParseUUIDPipe) transactionId: string,
    @Body('reason') reason: string,
  ) {
    return this.walletService.rejectWithdrawal(transactionId, reason);
  }
}
