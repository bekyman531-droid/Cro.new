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
import { ReferralsService } from './referrals.service';
import { ApplyReferralCodeDto } from '../dtos/referral.dto';
import { JwtGuard } from '../common/guards/jwt.guard';

@Controller('referrals')
export class ReferralsController {
  constructor(private referralsService: ReferralsService) {}

  @Get('my-referrals')
  @UseGuards(JwtGuard)
  async getMyReferrals(
    @Request() req,
    @Query('limit') limit: number = 20,
    @Query('offset') offset: number = 0,
  ) {
    return this.referralsService.getUserReferrals(req.user.id, limit, offset);
  }

  @Get('my-stats')
  @UseGuards(JwtGuard)
  async getReferralStats(@Request() req) {
    return this.referralsService.getReferralStats(req.user.id);
  }

  @Post('apply-code')
  @UseGuards(JwtGuard)
  @HttpCode(HttpStatus.CREATED)
  async applyReferralCode(@Request() req, @Body() applyReferralCodeDto: ApplyReferralCodeDto) {
    await this.referralsService.applyReferralCode(req.user.id, applyReferralCodeDto.referralCode);
    return { message: 'Referral code applied successfully' };
  }

  @Get('leaderboard')
  async getReferralLeaderboard(@Query('limit') limit: number = 100, @Query('offset') offset: number = 0) {
    return this.referralsService.getReferralLeaderboard(limit, offset);
  }
}
