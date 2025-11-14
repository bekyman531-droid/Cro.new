import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Games')
@Controller('games')
export class GamesController {
  @Get()
  @ApiOperation({ summary: 'Games endpoint placeholder' })
  @ApiResponse({ status: 200, description: 'Games module working' })
  getGamesStatus() {
    return { message: 'Games module is ready for implementation' };
  }
}