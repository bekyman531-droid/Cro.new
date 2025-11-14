import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  @Get()
  @ApiOperation({ summary: 'Auth endpoint placeholder' })
  @ApiResponse({ status: 200, description: 'Auth module working' })
  getAuthStatus() {
    return { message: 'Auth module is ready for implementation' };
  }
}