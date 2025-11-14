import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  UseGuards,
  Request,
  Query,
  Param,
  UseInterceptors,
  UploadedFile,
  Res,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Response } from 'express';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiConsumes } from '@nestjs/swagger';
import { KycService } from './kyc.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdminGuard } from '../auth/guards/admin.guard';
import { KycDocumentType, KycStatus } from './entities/kyc-document.entity';

@ApiTags('kyc')
@Controller('kyc')
export class KycController {
  constructor(private readonly kycService: KycService) {}

  @Post('upload')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @UseInterceptors(FileInterceptor('file'))
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Upload KYC document' })
  @ApiResponse({ status: 201, description: 'Document uploaded successfully' })
  uploadDocument(
    @Request() req,
    @UploadedFile() file: Express.Multer.File,
    @Body('documentType') documentType: KycDocumentType,
  ) {
    return this.kycService.uploadDocument(req.user.id, file, documentType);
  }

  @Get('my')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user KYC documents' })
  @ApiResponse({ status: 200, description: 'KYC documents retrieved successfully' })
  getMyDocuments(@Request() req) {
    return this.kycService.getUserDocuments(req.user.id);
  }

  @Get(':id/download')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Download KYC document' })
  @ApiResponse({ status: 200, description: 'Document downloaded successfully' })
  async downloadDocument(
    @Param('id') id: string,
    @Request() req,
    @Res() res: Response,
  ) {
    try {
      const { stream, mimeType, filename } = await this.kycService.getDocumentFileStream(id);
      
      res.set({
        'Content-Type': mimeType,
        'Content-Disposition': `attachment; filename="${filename}"`,
      });
      
      stream.pipe(res);
    } catch (error) {
      res.status(404).json({ message: error.message });
    }
  }

  @Get()
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all KYC documents (admin only)' })
  @ApiResponse({ status: 200, description: 'KYC documents retrieved successfully' })
  getAllDocuments(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('status') status?: KycStatus,
    @Query('documentType') documentType?: KycDocumentType,
    @Query('userId') userId?: string,
  ) {
    const filters: any = {};
    if (status) filters.status = status;
    if (documentType) filters.documentType = documentType;
    if (userId) filters.userId = userId;

    return this.kycService.getAllDocuments(
      parseInt(page.toString()),
      parseInt(limit.toString()),
      filters,
    );
  }

  @Get('pending')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get pending KYC documents (admin only)' })
  @ApiResponse({ status: 200, description: 'Pending KYC documents retrieved successfully' })
  getPendingDocuments() {
    return this.kycService.getPendingDocuments();
  }

  @Get('stats')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get KYC statistics (admin only)' })
  @ApiResponse({ status: 200, description: 'KYC statistics retrieved successfully' })
  getKycStats() {
    return this.kycService.getKycStats();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get KYC document by ID' })
  @ApiResponse({ status: 200, description: 'KYC document retrieved successfully' })
  findOne(@Param('id') id: string) {
    return this.kycService.getDocumentById(id);
  }

  @Patch(':id/status')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update KYC document status (admin only)' })
  @ApiResponse({ status: 200, description: 'KYC document status updated' })
  updateDocumentStatus(
    @Param('id') id: string,
    @Body('status') status: KycStatus,
    @Body('rejectionReason') rejectionReason?: string,
    @Request() req,
  ) {
    return this.kycService.updateDocumentStatus(id, status, req.user.id, rejectionReason);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete KYC document (admin only)' })
  @ApiResponse({ status: 200, description: 'KYC document deleted successfully' })
  remove(@Param('id') id: string) {
    return this.kycService.deleteDocument(id);
  }
}
