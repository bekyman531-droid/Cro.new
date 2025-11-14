import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBasicAuth } from '@nestjs/swagger';
import { AdminAuthGuard } from '../../common/guards/admin-auth.guard';

@ApiTags('Admin')
@Controller('admin')
export class AdminController {
  @Get()
  @UseGuards(AdminAuthGuard)
  @ApiBasicAuth()
  @ApiOperation({ summary: 'Admin endpoint placeholder' })
  @ApiResponse({ status: 200, description: 'Admin module working' })
  getAdminStatus() {
    return { message: 'Admin module is ready for implementation' };
  }
}