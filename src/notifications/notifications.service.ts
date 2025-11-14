import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notification, NotificationType, NotificationStatus } from './entities/notification.entity';
import { User } from '../users/entities/user.entity';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';
import * as nodemailer from 'nodemailer';
import { ConfigService } from '@nestjs/config';
import * as twilio from 'twilio';

@Injectable()
export class NotificationsService {
  private emailTransporter: nodemailer.Transporter;
  private twilioClient: twilio.Twilio;

  constructor(
    @InjectRepository(Notification)
    private notificationsRepository: Repository<Notification>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectQueue('email') private emailQueue: Queue,
    @InjectQueue('sms') private smsQueue: Queue,
    @InjectQueue('push') private pushQueue: Queue,
    private configService: ConfigService,
  ) {
    // Initialize email transporter
    this.emailTransporter = nodemailer.createTransporter({
      host: this.configService.get('SMTP_HOST'),
      port: parseInt(this.configService.get('SMTP_PORT') || '587'),
      secure: false,
      auth: {
        user: this.configService.get('SMTP_USER'),
        pass: this.configService.get('SMTP_PASS'),
      },
    });

    // Initialize Twilio client
    this.twilioClient = twilio(
      this.configService.get('TWILIO_ACCOUNT_SID'),
      this.configService.get('TWILIO_AUTH_TOKEN'),
    );
  }

  async create(
    userId: string,
    type: NotificationType,
    title: string,
    message: string,
    data?: Record<string, any>,
    options?: {
      sendEmail?: boolean;
      sendSms?: boolean;
      sendPush?: boolean;
    },
  ): Promise<Notification> {
    const notification = this.notificationsRepository.create({
      userId,
      type,
      title,
      message,
      data,
    });

    const savedNotification = await this.notificationsRepository.save(notification);

    const user = await this.usersRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Queue notifications based on options
    if (options?.sendEmail && user.email) {
      await this.emailQueue.add('sendEmail', {
        to: user.email,
        subject: title,
        text: message,
        notificationId: savedNotification.id,
      });
    }

    if (options?.sendSms && user.phoneNumber && user.isPhoneVerified) {
      await this.smsQueue.add('sendSms', {
        to: user.phoneNumber,
        message: `${title}: ${message}`,
        notificationId: savedNotification.id,
      });
    }

    if (options?.sendPush) {
      await this.pushQueue.add('sendPush', {
        userId,
        title,
        message,
        data,
        notificationId: savedNotification.id,
      });
    }

    return savedNotification;
  }

  async findById(id: string): Promise<Notification> {
    return this.notificationsRepository.findOne({
      where: { id },
      relations: ['user'],
    });
  }

  async findByUserId(
    userId: string,
    page = 1,
    limit = 10,
    filters?: {
      type?: NotificationType;
      status?: NotificationStatus;
      unreadOnly?: boolean;
    },
  ): Promise<{ notifications: Notification[]; total: number }> {
    const queryBuilder = this.notificationsRepository
      .createQueryBuilder('notification')
      .where('notification.userId = :userId', { userId })
      .orderBy('notification.createdAt', 'DESC');

    if (filters?.type) {
      queryBuilder.andWhere('notification.type = :type', { type: filters.type });
    }

    if (filters?.status) {
      queryBuilder.andWhere('notification.status = :status', { status: filters.status });
    }

    if (filters?.unreadOnly) {
      queryBuilder.andWhere('notification.status = :status', { status: NotificationStatus.UNREAD });
    }

    const [notifications, total] = await queryBuilder
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return { notifications, total };
  }

  async markAsRead(id: string): Promise<Notification> {
    await this.notificationsRepository.update(id, {
      status: NotificationStatus.READ,
      readAt: new Date(),
    });
    return this.findById(id);
  }

  async markAllAsRead(userId: string): Promise<void> {
    await this.notificationsRepository.update(
      { userId, status: NotificationStatus.UNREAD },
      {
        status: NotificationStatus.READ,
        readAt: new Date(),
      },
    );
  }

  async archive(id: string): Promise<Notification> {
    await this.notificationsRepository.update(id, {
      status: NotificationStatus.ARCHIVED,
      archivedAt: new Date(),
    });
    return this.findById(id);
  }

  async getUnreadCount(userId: string): Promise<number> {
    return this.notificationsRepository.count({
      where: {
        userId,
        status: NotificationStatus.UNREAD,
      },
    });
  }

  async sendEmail(to: string, subject: string, text: string, html?: string): Promise<void> {
    await this.emailTransporter.sendMail({
      from: this.configService.get('SMTP_USER'),
      to,
      subject,
      text,
      html,
    });
  }

  async sendSms(to: string, message: string): Promise<void> {
    await this.twilioClient.messages.create({
      body: message,
      from: this.configService.get('TWILIO_PHONE_NUMBER'),
      to,
    });
  }

  async sendPushNotification(userId: string, title: string, message: string, data?: any): Promise<void> {
    // This would integrate with push notification services like Firebase Cloud Messaging
    // For now, we'll just log it
    console.log(`Push notification to user ${userId}: ${title} - ${message}`, data);
  }

  // Specific notification methods
  async sendDepositNotification(userId: string, amount: number): Promise<void> {
    await this.create(
      userId,
      NotificationType.DEPOSIT,
      'Deposit Received',
      `Your deposit of $${amount} has been received and credited to your account.`,
      { amount },
      { sendEmail: true, sendPush: true },
    );
  }

  async sendWithdrawalNotification(userId: string, amount: number, status: string): Promise<void> {
    const title = status === 'approved' ? 'Withdrawal Approved' : 'Withdrawal Requested';
    const message = status === 'approved' 
      ? `Your withdrawal of $${amount} has been approved and processed.`
      : `Your withdrawal request of $${amount} has been received and is being processed.`;

    await this.create(
      userId,
      NotificationType.WITHDRAWAL,
      title,
      message,
      { amount, status },
      { sendEmail: true, sendPush: true },
    );
  }

  async sendBetNotification(userId: string, amount: number, eventName: string): Promise<void> {
    await this.create(
      userId,
      NotificationType.BET,
      'Bet Placed',
      `Your bet of $${amount} on ${eventName} has been placed successfully.`,
      { amount, eventName },
      { sendPush: true },
    );
  }

  async sendWinNotification(userId: string, amount: number, eventName: string): Promise<void> {
    await this.create(
      userId,
      NotificationType.WIN,
      'Congratulations! You Won!',
      `You've won $${amount} from your bet on ${eventName}. The amount has been credited to your account.`,
      { amount, eventName },
      { sendEmail: true, sendPush: true },
    );
  }

  async sendBonusNotification(userId: string, amount: number, bonusType: string): Promise<void> {
    await this.create(
      userId,
      NotificationType.BONUS,
      'Bonus Received',
      `You've received a ${bonusType} bonus of $${amount}. The amount has been credited to your account.`,
      { amount, bonusType },
      { sendEmail: true, sendPush: true },
    );
  }

  async sendReferralNotification(userId: string, referredUserName: string, bonusAmount: number): Promise<void> {
    await this.create(
      userId,
      NotificationType.REFERRAL,
      'Referral Bonus!',
      `${referredUserName} has joined using your referral code. You've earned a $${bonusAmount} bonus.`,
      { referredUserName, bonusAmount },
      { sendEmail: true, sendPush: true },
    );
  }

  async sendKycNotification(userId: string, status: string, reason?: string): Promise<void> {
    const title = status === 'verified' ? 'KYC Verified' : 'KYC Update';
    const message = status === 'verified'
      ? 'Your identity verification has been approved. You now have full access to all features.'
      : `Your identity verification has been ${status}${reason ? ': ' + reason : ''}`;

    await this.create(
      userId,
      NotificationType.KYC,
      title,
      message,
      { status, reason },
      { sendEmail: true, sendPush: true },
    );
  }

  async sendEmailVerification(email: string, token: string): Promise<void> {
    const verificationUrl = `${this.configService.get('FRONTEND_URL') || 'http://localhost:3001'}/verify-email?token=${token}`;
    
    await this.sendEmail(
      email,
      'Verify Your Email Address',
      `Please click the following link to verify your email address: ${verificationUrl}`,
      `<p>Please click the following link to verify your email address:</p><p><a href="${verificationUrl}">Verify Email</a></p>`,
    );
  }

  async sendPasswordReset(email: string, token: string): Promise<void> {
    const resetUrl = `${this.configService.get('FRONTEND_URL') || 'http://localhost:3001'}/reset-password?token=${token}`;
    
    await this.sendEmail(
      email,
      'Reset Your Password',
      `Please click the following link to reset your password: ${resetUrl}`,
      `<p>Please click the following link to reset your password:</p><p><a href="${resetUrl}">Reset Password</a></p>`,
    );
  }

  async sendSmsVerification(phoneNumber: string, code: string): Promise<void> {
    await this.sendSms(phoneNumber, `Your verification code is: ${code}`);
  }

  async markEmailSent(id: string): Promise<void> {
    await this.notificationsRepository.update(id, {
      isEmailSent: true,
      emailSentAt: new Date(),
    });
  }

  async markSmsSent(id: string): Promise<void> {
    await this.notificationsRepository.update(id, {
      isSmsSent: true,
      smsSentAt: new Date(),
    });
  }

  async markPushSent(id: string): Promise<void> {
    await this.notificationsRepository.update(id, {
      isPushSent: true,
      pushSentAt: new Date(),
    });
  }

  async remove(id: string): Promise<void> {
    await this.notificationsRepository.delete(id);
  }
}
