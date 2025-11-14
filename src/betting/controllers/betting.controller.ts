import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Betting')
@Controller('betting')
export class BettingController {
  @Get()
  @ApiOperation({ summary: 'Betting endpoint placeholder' })
  @ApiResponse({ status: 200, description: 'Betting module working' })
  getBettingStatus() {
    return { message: 'Betting module is ready for implementation' };
  }
}