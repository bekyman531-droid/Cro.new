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
import { BonusesService } from './bonuses.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdminGuard } from '../auth/guards/admin.guard';
import { CreateBonusDto } from './dto/create-bonus.dto';
import { ClaimBonusDto } from './dto/claim-bonus.dto';
import { BonusStatus, UserBonusStatus } from './entities/bonus.entity';

@ApiTags('bonuses')
@Controller('bonuses')
export class BonusesController {
  constructor(private readonly bonusesService: BonusesService) {}

  @Get()
  @ApiOperation({ summary: 'Get all available bonuses' })
  @ApiResponse({ status: 200, description: 'Bonuses retrieved successfully' })
  getAvailableBonuses(@Query('status') status?: BonusStatus) {
    return this.bonusesService.findAllBonuses(status as any);
  }

  @Get('my')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user bonuses' })
  @ApiResponse({ status: 200, description: 'User bonuses retrieved successfully' })
  getMyBonuses(
    @Request() req,
    @Query('status') status?: UserBonusStatus,
  ) {
    return this.bonusesService.getUserBonuses(req.user.id, status as any);
  }

  @Get('stats')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user bonus statistics' })
  @ApiResponse({ status: 200, description: 'Bonus statistics retrieved successfully' })
  getMyBonusStats(@Request() req) {
    return this.bonusesService.getBonusStats(req.user.id);
  }

  @Post('claim/:bonusId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Claim bonus by ID' })
  @ApiResponse({ status: 201, description: 'Bonus claimed successfully' })
  claimBonus(@Request() req, @Param('bonusId', ParseUUIDPipe) bonusId: string) {
    return this.bonusesService.claimBonus(req.user.id, bonusId);
  }

  @Post('claim-code')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Claim bonus by code' })
  @ApiResponse({ status: 201, description: 'Bonus claimed successfully' })
  claimBonusByCode(@Request() req, @Body() claimBonusDto: ClaimBonusDto) {
    return this.bonusesService.claimBonusByCode(req.user.id, claimBonusDto.code);
  }

  @Post('welcome')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Claim welcome bonus' })
  @ApiResponse({ status: 201, description: 'Welcome bonus claimed successfully' })
  claimWelcomeBonus(@Request() req) {
    return this.bonusesService.giveWelcomeBonus(req.user.id);
  }

  @Post('daily-login')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Claim daily login bonus' })
  @ApiResponse({ status: 201, description: 'Daily login bonus claimed successfully' })
  claimDailyLoginBonus(@Request() req) {
    return this.bonusesService.giveDailyLoginBonus(req.user.id);
  }

  @Get('stats/all')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all bonus statistics (admin only)' })
  @ApiResponse({ status: 200, description: 'All bonus statistics retrieved successfully' })
  getAllBonusStats() {
    return this.bonusesService.getBonusStats();
  }

  @Post()
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create new bonus (admin only)' })
  @ApiResponse({ status: 201, description: 'Bonus created successfully' })
  createBonus(@Body() createBonusDto: CreateBonusDto) {
    return this.bonusesService.createBonus(createBonusDto);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get bonus by ID' })
  @ApiResponse({ status: 200, description: 'Bonus retrieved successfully' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.bonusesService.findBonusById(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update bonus (admin only)' })
  @ApiResponse({ status: 200, description: 'Bonus updated successfully' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() updateData: any) {
    return this.bonusesService.updateBonus(id, updateData);
  }

  @Delete('bonus/:id')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete bonus (admin only)' })
  @ApiResponse({ status: 200, description: 'Bonus deleted successfully' })
  removeBonus(@Param('id', ParseUUIDPipe) id: string) {
    return this.bonusesService.removeBonus(id);
  }

  @Delete('user-bonus/:id')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete user bonus (admin only)' })
  @ApiResponse({ status: 200, description: 'User bonus deleted successfully' })
  removeUserBonus(@Param('id', ParseUUIDPipe) id: string) {
    return this.bonusesService.removeUserBonus(id);
  }
}
