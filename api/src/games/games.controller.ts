import {
  Controller,
  Get,
  Post,
  Put,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { GamesService } from './games.service';
import { CreateGameDto, UpdateGameDto, PlaceBetDto, BetResultDto } from '../dtos/game.dto';
import { JwtGuard } from '../common/guards/jwt.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';

@Controller('games')
export class GamesController {
  constructor(private gamesService: GamesService) {}

  @Get()
  async getAllGames(
    @Query('category') category?: string,
    @Query('limit') limit: number = 20,
    @Query('offset') offset: number = 0,
  ) {
    return this.gamesService.getAllGames(category, limit, offset);
  }

  @Get(':id')
  async getGameById(@Param('id') id: string) {
    return this.gamesService.getGameById(id);
  }

  @Get(':id/statistics')
  async getGameStatistics(@Param('id') id: string) {
    return this.gamesService.getGameStatistics(id);
  }

  @Post()
  @Roles('admin', 'super_admin')
  @UseGuards(JwtGuard, RolesGuard)
  @HttpCode(HttpStatus.CREATED)
  async createGame(@Body() createGameDto: CreateGameDto) {
    return this.gamesService.createGame(createGameDto);
  }

  @Put(':id')
  @Roles('admin', 'super_admin')
  @UseGuards(JwtGuard, RolesGuard)
  async updateGame(@Param('id') id: string, @Body() updateGameDto: UpdateGameDto) {
    return this.gamesService.updateGame(id, updateGameDto);
  }

  @Post(':id/bet')
  @UseGuards(JwtGuard)
  @HttpCode(HttpStatus.CREATED)
  async placeBet(@Request() req, @Param('id') gameId: string, @Body() placeBetDto: PlaceBetDto) {
    return this.gamesService.placeBet(req.user.id, gameId, placeBetDto.betAmount);
  }

  @Post(':id/bet-result')
  @Roles('admin', 'super_admin')
  @UseGuards(JwtGuard, RolesGuard)
  @HttpCode(HttpStatus.CREATED)
  async processBetResult(
    @Param('id') bettingHistoryId: string,
    @Body() betResultDto: BetResultDto,
  ) {
    return this.gamesService.processBetResult(
      bettingHistoryId,
      betResultDto.won,
      betResultDto.multiplier,
    );
  }

  @Get('user/history')
  @UseGuards(JwtGuard)
  async getUserBettingHistory(
    @Request() req,
    @Query('gameId') gameId?: string,
    @Query('limit') limit: number = 20,
    @Query('offset') offset: number = 0,
  ) {
    return this.gamesService.getBettingHistory(req.user.id, gameId, limit, offset);
  }
}
