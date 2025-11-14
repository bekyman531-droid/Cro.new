import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Delete,
  UseGuards,
  Request,
  Query,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { BettingService } from './betting.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdminGuard } from '../auth/guards/admin.guard';
import { CreateEventDto } from './dto/create-event.dto';
import { PlaceBetDto } from './dto/place-bet.dto';
import { PlaceParlayDto } from './dto/place-parlay.dto';
import { SportType, EventStatus } from './entities/sport-event.entity';

@ApiTags('betting')
@Controller('betting')
export class BettingController {
  constructor(private readonly bettingService: BettingService) {}

  // Events endpoints
  @Get('events')
  @ApiOperation({ summary: 'Get all sport events' })
  @ApiResponse({ status: 200, description: 'Events retrieved successfully' })
  getEvents(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('sport') sport?: SportType,
    @Query('status') status?: EventStatus,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    const filters: any = {};
    if (sport) filters.sport = sport;
    if (status) filters.status = status;
    if (startDate) filters.startDate = new Date(startDate);
    if (endDate) filters.endDate = new Date(endDate);

    return this.bettingService.findAllEvents(
      parseInt(page.toString()),
      parseInt(limit.toString()),
      filters,
    );
  }

  @Get('events/live')
  @ApiOperation({ summary: 'Get live events' })
  @ApiResponse({ status: 200, description: 'Live events retrieved successfully' })
  getLiveEvents() {
    return this.bettingService.getLiveEvents();
  }

  @Get('events/upcoming')
  @ApiOperation({ summary: 'Get upcoming events' })
  @ApiResponse({ status: 200, description: 'Upcoming events retrieved successfully' })
  getUpcomingEvents(@Query('hours') hours = 24) {
    return this.bettingService.getUpcomingEvents(parseInt(hours.toString()));
  }

  @Get('events/:id')
  @ApiOperation({ summary: 'Get event by ID' })
  @ApiResponse({ status: 200, description: 'Event retrieved successfully' })
  getEvent(@Param('id', ParseUUIDPipe) id: string) {
    return this.bettingService.findEventById(id);
  }

  @Post('events')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create new event (admin only)' })
  @ApiResponse({ status: 201, description: 'Event created successfully' })
  createEvent(@Body() createEventDto: CreateEventDto) {
    return this.bettingService.createEvent(createEventDto);
  }

  @Patch('events/:id')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update event (admin only)' })
  @ApiResponse({ status: 200, description: 'Event updated successfully' })
  updateEvent(@Param('id', ParseUUIDPipe) id: string, @Body() updateData: any) {
    return this.bettingService.updateEvent(id, updateData);
  }

  @Patch('events/:id/odds')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update live odds (admin only)' })
  @ApiResponse({ status: 200, description: 'Live odds updated successfully' })
  updateLiveOdds(@Param('id', ParseUUIDPipe) id: string, @Body('odds') odds: any) {
    return this.bettingService.updateLiveOdds(id, odds);
  }

  @Patch('events/:id/live')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update live data (admin only)' })
  @ApiResponse({ status: 200, description: 'Live data updated successfully' })
  updateLiveData(@Param('id', ParseUUIDPipe) id: string, @Body('liveData') liveData: any) {
    return this.bettingService.updateLiveData(id, liveData);
  }

  @Post('events/:id/settle')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Settle event (admin only)' })
  @ApiResponse({ status: 200, description: 'Event settled successfully' })
  settleEvent(@Param('id', ParseUUIDPipe) id: string, @Body('result') result: any) {
    return this.bettingService.settleEvent(id, result);
  }

  @Delete('events/:id')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete event (admin only)' })
  @ApiResponse({ status: 200, description: 'Event deleted successfully' })
  removeEvent(@Param('id', ParseUUIDPipe) id: string) {
    return this.bettingService.removeEvent(id);
  }

  // Bets endpoints
  @Post('bet')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Place a bet' })
  @ApiResponse({ status: 201, description: 'Bet placed successfully' })
  placeBet(@Request() req, @Body() placeBetDto: PlaceBetDto) {
    return this.bettingService.placeBet(
      req.user.id,
      placeBetDto.eventId,
      placeBetDto.amount,
      placeBetDto.selection,
      placeBetDto.odds,
      placeBetDto.type,
    );
  }

  @Post('parlay')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Place a parlay bet' })
  @ApiResponse({ status: 201, description: 'Parlay bet placed successfully' })
  placeParlayBet(@Request() req, @Body() placeParlayDto: PlaceParlayDto) {
    return this.bettingService.placeParlayBet(
      req.user.id,
      placeParlayDto.amount,
      placeParlayDto.selections,
    );
  }

  @Get('bets/my')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user bets' })
  @ApiResponse({ status: 200, description: 'User bets retrieved successfully' })
  getMyBets(
    @Request() req,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    const filters: any = {};
    if (type) filters.type = type;
    if (status) filters.status = status;
    if (startDate) filters.startDate = new Date(startDate);
    if (endDate) filters.endDate = new Date(endDate);

    return this.bettingService.getUserBets(
      req.user.id,
      parseInt(page.toString()),
      parseInt(limit.toString()),
      filters,
    );
  }

  @Get('bets/stats')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user betting statistics' })
  @ApiResponse({ status: 200, description: 'Betting statistics retrieved successfully' })
  getMyBettingStats(@Request() req) {
    return this.bettingService.getBettingStats(req.user.id);
  }

  @Get('bets/stats/all')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all betting statistics (admin only)' })
  @ApiResponse({ status: 200, description: 'Betting statistics retrieved successfully' })
  getAllBettingStats() {
    return this.bettingService.getBettingStats();
  }

  @Get('bets/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get bet by ID' })
  @ApiResponse({ status: 200, description: 'Bet retrieved successfully' })
  getBet(@Param('id', ParseUUIDPipe) id: string) {
    return this.bettingService.settleBet(id);
  }

  @Post('bets/:id/settle')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Settle bet (admin only)' })
  @ApiResponse({ status: 200, description: 'Bet settled successfully' })
  settleBet(@Param('id', ParseUUIDPipe) id: string, @Body('result') result?: any) {
    return this.bettingService.settleBet(id, result);
  }

  @Delete('bets/:id')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete bet (admin only)' })
  @ApiResponse({ status: 200, description: 'Bet deleted successfully' })
  removeBet(@Param('id', ParseUUIDPipe) id: string) {
    return this.bettingService.removeBet(id);
  }
}
