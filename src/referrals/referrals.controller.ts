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
import { ReferralsService } from './referrals.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdminGuard } from '../auth/guards/admin.guard';
import { ApplyReferralDto } from './dto/apply-referral.dto';

@ApiTags('referrals')
@Controller('referrals')
export class ReferralsController {
  constructor(private readonly referralsService: ReferralsService) {}

  @Get('my-code')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user referral code' })
  @ApiResponse({ status: 200, description: 'Referral code retrieved successfully' })
  getMyReferralCode(@Request() req) {
    return this.referralsService.getUserReferralCode(req.user.id);
  }

  @Get('my-referrals')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user referrals' })
  @ApiResponse({ status: 200, description: 'User referrals retrieved successfully' })
  getMyReferrals(
    @Request() req,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.referralsService.getUserReferrals(
      req.user.id,
      parseInt(page.toString()),
      parseInt(limit.toString()),
    );
  }

  @Get('stats')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user referral statistics' })
  @ApiResponse({ status: 200, description: 'Referral statistics retrieved successfully' })
  getMyReferralStats(@Request() req) {
    return this.referralsService.getReferralStats(req.user.id);
  }

  @Post('apply')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Apply referral code' })
  @ApiResponse({ status: 201, description: 'Referral code applied successfully' })
  applyReferral(@Request() req, @Body() applyReferralDto: ApplyReferralDto) {
    return this.referralsService.applyReferral(req.user.id, applyReferralDto.referralCode);
  }

  @Get()
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all referrals (admin only)' })
  @ApiResponse({ status: 200, description: 'All referrals retrieved successfully' })
  getAllReferrals(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.referralsService.getAllReferrals(
      parseInt(page.toString()),
      parseInt(limit.toString()),
    );
  }

  @Get('stats/all')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all referral statistics (admin only)' })
  @ApiResponse({ status: 200, description: 'All referral statistics retrieved successfully' })
  getAllReferralStats() {
    return this.referralsService.getReferralStats();
  }

  @Post('complete/:userId')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Complete referral (admin only)' })
  @ApiResponse({ status: 200, description: 'Referral completed successfully' })
  completeReferral(
    @Param('userId', ParseUUIDPipe) userId: string,
    @Body('depositAmount') depositAmount: number,
  ) {
    return this.referralsService.completeReferral(userId, depositAmount);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete referral (admin only)' })
  @ApiResponse({ status: 200, description: 'Referral deleted successfully' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.referralsService.remove(id);
  }
}
