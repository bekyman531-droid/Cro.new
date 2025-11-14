import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Notifications')
@Controller('notifications')
export class NotificationsController {
  @Get()
  @ApiOperation({ summary: 'Notifications endpoint placeholder' })
  @ApiResponse({ status: 200, description: 'Notifications module working' })
  getNotificationsStatus() {
    return { message: 'Notifications module is ready for implementation' };
  }
}