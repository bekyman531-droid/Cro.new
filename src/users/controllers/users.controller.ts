import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  @Get()
  @ApiOperation({ summary: 'Users endpoint placeholder' })
  @ApiResponse({ status: 200, description: 'Users module working' })
  getUsersStatus() {
    return { message: 'Users module is ready for implementation' };
  }
}