import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Wallet')
@Controller('wallet')
export class WalletController {
  @Get()
  @ApiOperation({ summary: 'Wallet endpoint placeholder' })
  @ApiResponse({ status: 200, description: 'Wallet module working' })
  getWalletStatus() {
    return { message: 'Wallet module is ready for implementation' };
  }
}