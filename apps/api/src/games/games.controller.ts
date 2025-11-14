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
import { GamesService } from './games.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdminGuard } from '../auth/guards/admin.guard';
import { CreateGameDto } from './dto/create-game.dto';
import { PlaySlotsDto } from './dto/play-slots.dto';
import { PlayRouletteDto } from './dto/play-roulette.dto';
import { PlayCrashDto } from './dto/play-crash.dto';
import { PlayCoinTossDto } from './dto/play-coin-toss.dto';
import { PlayDiceDto } from './dto/play-dice.dto';
import { GameType } from './entities/game.entity';

@ApiTags('games')
@Controller('games')
export class GamesController {
  constructor(private readonly gamesService: GamesService) {}

  @Get()
  @ApiOperation({ summary: 'Get all available games' })
  @ApiResponse({ status: 200, description: 'Games retrieved successfully' })
  findAll(@Query('status') status?: string) {
    return this.gamesService.findAllGames(status as any);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get game by ID' })
  @ApiResponse({ status: 200, description: 'Game retrieved successfully' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.gamesService.findGameById(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create new game (admin only)' })
  @ApiResponse({ status: 201, description: 'Game created successfully' })
  create(@Body() createGameDto: CreateGameDto) {
    return this.gamesService.createGame(createGameDto);
  }

  @Post('slots')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Play slots game' })
  @ApiResponse({ status: 201, description: 'Slots game played successfully' })
  playSlots(@Request() req, @Body() playSlotsDto: PlaySlotsDto) {
    return this.gamesService.playSlots(req.user.id, playSlotsDto.betAmount, playSlotsDto.lines);
  }

  @Post('roulette')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Play roulette game' })
  @ApiResponse({ status: 201, description: 'Roulette game played successfully' })
  playRoulette(@Request() req, @Body() playRouletteDto: PlayRouletteDto) {
    return this.gamesService.playRoulette(
      req.user.id,
      playRouletteDto.betAmount,
      playRouletteDto.betType,
      playRouletteDto.betValue,
    );
  }

  @Post('crash')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Play crash game' })
  @ApiResponse({ status: 201, description: 'Crash game played successfully' })
  playCrash(@Request() req, @Body() playCrashDto: PlayCrashDto) {
    return this.gamesService.playCrash(req.user.id, playCrashDto.betAmount, playCrashDto.cashoutMultiplier);
  }

  @Post('coin-toss')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Play coin toss game' })
  @ApiResponse({ status: 201, description: 'Coin toss game played successfully' })
  playCoinToss(@Request() req, @Body() playCoinTossDto: PlayCoinTossDto) {
    return this.gamesService.playCoinToss(req.user.id, playCoinTossDto.betAmount, playCoinTossDto.choice);
  }

  @Post('dice')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Play dice game' })
  @ApiResponse({ status: 201, description: 'Dice game played successfully' })
  playDice(@Request() req, @Body() playDiceDto: PlayDiceDto) {
    return this.gamesService.playDice(
      req.user.id,
      playDiceDto.betAmount,
      playDiceDto.prediction,
      playDiceDto.value,
    );
  }

  @Get('sessions/my')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user game sessions' })
  @ApiResponse({ status: 200, description: 'Game sessions retrieved successfully' })
  getMyGameSessions(
    @Request() req,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('gameId') gameId?: string,
    @Query('status') status?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    const filters: any = {};
    if (gameId) filters.gameId = gameId;
    if (status) filters.status = status;
    if (startDate) filters.startDate = new Date(startDate);
    if (endDate) filters.endDate = new Date(endDate);

    return this.gamesService.getUserGameSessions(
      req.user.id,
      parseInt(page.toString()),
      parseInt(limit.toString()),
      filters,
    );
  }

  @Get('sessions/my/stats')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user game statistics' })
  @ApiResponse({ status: 200, description: 'Game statistics retrieved successfully' })
  getMyGameStats(@Request() req) {
    return this.gamesService.getUserGameStats(req.user.id);
  }

  @Get('stats')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get game statistics (admin only)' })
  @ApiResponse({ status: 200, description: 'Game statistics retrieved successfully' })
  getGameStats(@Query('gameId') gameId?: string) {
    return this.gamesService.getGameStats(gameId);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update game (admin only)' })
  @ApiResponse({ status: 200, description: 'Game updated successfully' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() updateData: any) {
    return this.gamesService.updateGame(id, updateData);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete game (admin only)' })
  @ApiResponse({ status: 200, description: 'Game deleted successfully' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.gamesService.deleteGame(id);
  }
}
