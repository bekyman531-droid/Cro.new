import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';

export enum KycDocumentType {
  ID_CARD = 'id_card',
  PASSPORT = 'passport',
  DRIVER_LICENSE = 'driver_license',
  SELFIE = 'selfie',
  PROOF_OF_ADDRESS = 'proof_of_address',
}

export enum KycStatus {
  PENDING = 'pending',
  UNDER_REVIEW = 'under_review',
  VERIFIED = 'verified',
  REJECTED = 'rejected',
  EXPIRED = 'expired',
}

@Entity('kyc_documents')
export class KycDocument {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, user => user.kycDocuments)
  @JoinColumn()
  user: User;

  @Column({ type: 'uuid' })
  userId: string;

  @Column({ type: 'enum', enum: KycDocumentType })
  documentType: KycDocumentType;

  @Column({ type: 'enum', enum: KycStatus, default: KycStatus.PENDING })
  status: KycStatus;

  @Column()
  fileName: string;

  @Column()
  originalName: string;

  @Column()
  filePath: string;

  @Column()
  fileSize: number;

  @Column()
  mimeType: string;

  @Column({ type: 'jsonb', nullable: true })
  metadata: {
    width?: number;
    height?: number;
    extractedText?: string;
    faceDetected?: boolean;
    documentNumber?: string;
    expiryDate?: string;
    issuedDate?: string;
    fullName?: string;
    dateOfBirth?: string;
    nationality?: string;
  };

  @Column({ nullable: true })
  rejectionReason: string;

  @Column({ nullable: true })
  verifiedAt: Date;

  @Column({ nullable: true })
  rejectedAt: Date;

  @Column({ nullable: true })
  expiresAt: Date;

  @Column({ type: 'uuid', nullable: true })
  verifiedBy: string; // Admin user ID who verified

  @Column({ type: 'uuid', nullable: true })
  rejectedBy: string; // Admin user ID who rejected

  @Column({ type: 'jsonb', nullable: true })
  aiAnalysis: {
    confidence: number;
    isAuthentic: boolean;
    isManipulated: boolean;
    faceMatch?: number;
    documentMatch?: number;
    riskScore: number;
    flags: string[];
  };

  @Column({ type: 'jsonb', nullable: true })
  manualReview: {
    reviewedBy: string;
    reviewNotes: string;
    additionalChecks: string[];
  };

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
