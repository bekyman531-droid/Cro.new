import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  Request,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { WalletsService } from './wallets.service';
import { DepositDto, WithdrawalDto } from '../dtos/wallet.dto';
import { JwtGuard } from '../common/guards/jwt.guard';

@Controller('wallets')
export class WalletsController {
  constructor(private walletsService: WalletsService) {}

  @Get()
  @UseGuards(JwtGuard)
  async getWallet(@Request() req) {
    return this.walletsService.getWalletByUserId(req.user.id);
  }

  @Post('deposit')
  @UseGuards(JwtGuard)
  @HttpCode(HttpStatus.CREATED)
  async deposit(@Request() req, @Body() depositDto: DepositDto) {
    return this.walletsService.deposit(req.user.id, depositDto.amount);
  }

  @Post('withdraw')
  @UseGuards(JwtGuard)
  @HttpCode(HttpStatus.CREATED)
  async withdraw(@Request() req, @Body() withdrawalDto: WithdrawalDto) {
    return this.walletsService.withdraw(req.user.id, withdrawalDto.amount);
  }

  @Get('transactions')
  @UseGuards(JwtGuard)
  async getTransactions(
    @Request() req,
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('limit') limit: number = 20,
    @Query('offset') offset: number = 0,
  ) {
    return this.walletsService.getTransactionHistory(req.user.id, type, status, limit, offset);
  }
}
