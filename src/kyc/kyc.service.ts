import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { KycDocument, KycDocumentType, KycStatus } from './entities/kyc-document.entity';
import { User } from '../users/entities/user.entity';
import { NotificationsService } from '../notifications/notifications.service';
import * as sharp from 'sharp';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class KycService {
  constructor(
    @InjectRepository(KycDocument)
    private kycDocumentsRepository: Repository<KycDocument>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private notificationsService: NotificationsService,
  ) {}

  async uploadDocument(
    userId: string,
    file: Express.Multer.File,
    documentType: KycDocumentType,
  ): Promise<KycDocument> {
    const user = await this.usersRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Check if user already has a verified document of this type
    const existingDocument = await this.kycDocumentsRepository.findOne({
      where: {
        userId,
        documentType,
        status: KycStatus.VERIFIED,
      },
    });

    if (existingDocument) {
      throw new BadRequestException(`You already have a verified ${documentType}`);
    }

    // Process image if it's an image file
    let metadata: any = {};
    if (file.mimetype.startsWith('image/')) {
      try {
        const imageInfo = await sharp(file.path).metadata();
        metadata = {
          width: imageInfo.width,
          height: imageInfo.height,
        };

        // Create thumbnail
        const thumbnailPath = file.path.replace(/(\.[^.]+)$/, '_thumb$1');
        await sharp(file.path)
          .resize(300, 300, { fit: 'inside' })
          .jpeg({ quality: 80 })
          .toFile(thumbnailPath);
      } catch (error) {
        console.error('Error processing image:', error);
      }
    }

    // Create KYC document record
    const kycDocument = this.kycDocumentsRepository.create({
      userId,
      documentType,
      fileName: file.filename,
      originalName: file.originalname,
      filePath: file.path,
      fileSize: file.size,
      mimeType: file.mimetype,
      metadata,
    });

    const savedDocument = await this.kycDocumentsRepository.save(kycDocument);

    // Update user KYC status if this is their first document
    const documentCount = await this.kycDocumentsRepository.count({
      where: { userId },
    });

    if (documentCount === 1) {
      await this.usersRepository.update(userId, {
        kycStatus: KycStatus.PENDING,
      });
    }

    // Send notification
    await this.notificationsService.create(
      userId,
      'kyc' as any,
      'Document Uploaded',
      `Your ${documentType.replace('_', ' ')} has been uploaded and is pending review.`,
      { documentId: savedDocument.id, documentType },
      { sendEmail: true, sendPush: true },
    );

    return savedDocument;
  }

  async getUserDocuments(userId: string): Promise<KycDocument[]> {
    return this.kycDocumentsRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async getDocumentById(id: string): Promise<KycDocument> {
    return this.kycDocumentsRepository.findOne({
      where: { id },
      relations: ['user'],
    });
  }

  async updateDocumentStatus(
    id: string,
    status: KycStatus,
    adminId: string,
    rejectionReason?: string,
  ): Promise<KycDocument> {
    const document = await this.getDocumentById(id);
    if (!document) {
      throw new NotFoundException('Document not found');
    }

    const updateData: Partial<KycDocument> = {
      status,
    };

    if (status === KycStatus.VERIFIED) {
      updateData.verifiedAt = new Date();
      updateData.verifiedBy = adminId;
    } else if (status === KycStatus.REJECTED) {
      updateData.rejectedAt = new Date();
      updateData.rejectedBy = adminId;
      updateData.rejectionReason = rejectionReason;
    } else if (status === KycStatus.UNDER_REVIEW) {
      // Additional review logic can be added here
    }

    await this.kycDocumentsRepository.update(id, updateData);

    const updatedDocument = await this.getDocumentById(id);

    // Update user KYC status
    await this.updateUserKycStatus(document.userId);

    // Send notification to user
    let notificationTitle = 'KYC Document Update';
    let notificationMessage = '';

    switch (status) {
      case KycStatus.VERIFIED:
        notificationTitle = 'Document Verified';
        notificationMessage = `Your ${document.documentType.replace('_', ' ')} has been successfully verified.`;
        break;
      case KycStatus.REJECTED:
        notificationTitle = 'Document Rejected';
        notificationMessage = `Your ${document.documentType.replace('_', ' ')} has been rejected. ${rejectionReason ? 'Reason: ' + rejectionReason : ''}`;
        break;
      case KycStatus.UNDER_REVIEW:
        notificationTitle = 'Document Under Review';
        notificationMessage = `Your ${document.documentType.replace('_', ' ')} is currently under review.`;
        break;
    }

    await this.notificationsService.sendKycNotification(
      document.userId,
      status.toLowerCase(),
      rejectionReason,
    );

    return updatedDocument;
  }

  private async updateUserKycStatus(userId: string): Promise<void> {
    const documents = await this.getUserDocuments(userId);
    
    const requiredDocuments = [
      KycDocumentType.ID_CARD,
      KycDocumentType.SELFIE,
    ];

    const hasAllRequiredDocuments = requiredDocuments.every(docType =>
      documents.some(doc => doc.documentType === docType && doc.status === KycStatus.VERIFIED)
    );

    const hasAnyRejectedDocument = documents.some(doc => doc.status === KycStatus.REJECTED);

    let newStatus: KycStatus;
    if (hasAllRequiredDocuments) {
      newStatus = KycStatus.VERIFIED;
    } else if (hasAnyRejectedDocument) {
      newStatus = KycStatus.REJECTED;
    } else {
      newStatus = KycStatus.PENDING;
    }

    await this.usersRepository.update(userId, { kycStatus: newStatus });
  }

  async getAllDocuments(
    page = 1,
    limit = 10,
    filters?: {
      status?: KycStatus;
      documentType?: KycDocumentType;
      userId?: string;
    },
  ): Promise<{ documents: KycDocument[]; total: number }> {
    const queryBuilder = this.kycDocumentsRepository
      .createQueryBuilder('document')
      .leftJoinAndSelect('document.user', 'user')
      .orderBy('document.createdAt', 'DESC');

    if (filters?.status) {
      queryBuilder.andWhere('document.status = :status', { status: filters.status });
    }

    if (filters?.documentType) {
      queryBuilder.andWhere('document.documentType = :documentType', { documentType: filters.documentType });
    }

    if (filters?.userId) {
      queryBuilder.andWhere('document.userId = :userId', { userId: filters.userId });
    }

    const [documents, total] = await queryBuilder
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return { documents, total };
  }

  async getPendingDocuments(): Promise<KycDocument[]> {
    return this.kycDocumentsRepository.find({
      where: { status: KycStatus.PENDING },
      relations: ['user'],
      order: { createdAt: 'ASC' },
    });
  }

  async getKycStats(): Promise<any> {
    const stats = await this.kycDocumentsRepository
      .createQueryBuilder('document')
      .select('document.status', 'status')
      .addSelect('document.documentType', 'documentType')
      .addSelect('COUNT(*)', 'count')
      .groupBy('document.status, document.documentType')
      .getRawMany();

    const result = {
      totalDocuments: 0,
      pendingDocuments: 0,
      verifiedDocuments: 0,
      rejectedDocuments: 0,
      byType: {},
    };

    stats.forEach(stat => {
      const count = parseInt(stat.count);
      result.totalDocuments += count;

      switch (stat.status) {
        case KycStatus.PENDING:
          result.pendingDocuments += count;
          break;
        case KycStatus.VERIFIED:
          result.verifiedDocuments += count;
          break;
        case KycStatus.REJECTED:
          result.rejectedDocuments += count;
          break;
      }

      if (!result.byType[stat.documentType]) {
        result.byType[stat.documentType] = {
          total: 0,
          pending: 0,
          verified: 0,
          rejected: 0,
        };
      }

      result.byType[stat.documentType].total += count;
      
      switch (stat.status) {
        case KycStatus.PENDING:
          result.byType[stat.documentType].pending += count;
          break;
        case KycStatus.VERIFIED:
          result.byType[stat.documentType].verified += count;
          break;
        case KycStatus.REJECTED:
          result.byType[stat.documentType].rejected += count;
          break;
      }
    });

    return result;
  }

  async deleteDocument(id: string): Promise<void> {
    const document = await this.getDocumentById(id);
    if (document) {
      // Delete physical file
      try {
        if (fs.existsSync(document.filePath)) {
          fs.unlinkSync(document.filePath);
        }
        
        // Delete thumbnail if exists
        const thumbnailPath = document.filePath.replace(/(\.[^.]+)$/, '_thumb$1');
        if (fs.existsSync(thumbnailPath)) {
          fs.unlinkSync(thumbnailPath);
        }
      } catch (error) {
        console.error('Error deleting files:', error);
      }

      // Delete database record
      await this.kycDocumentsRepository.delete(id);

      // Update user KYC status
      await this.updateUserKycStatus(document.userId);
    }
  }

  async getDocumentFileStream(documentId: string): Promise<{ stream: fs.ReadStream; mimeType: string; filename: string }> {
    const document = await this.getDocumentById(documentId);
    if (!document) {
      throw new NotFoundException('Document not found');
    }

    if (!fs.existsSync(document.filePath)) {
      throw new NotFoundException('File not found');
    }

    const stream = fs.createReadStream(document.filePath);
    return {
      stream,
      mimeType: document.mimeType,
      filename: document.originalName,
    };
  }
}
