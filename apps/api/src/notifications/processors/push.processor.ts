import { Processor, Process } from '@nestjs/bull';
import { Job } from 'bull';
import { NotificationsService } from '../notifications.service';

@Processor('push')
export class PushProcessor {
  constructor(private notificationsService: NotificationsService) {}

  @Process('sendPush')
  async handleSendPush(job: Job) {
    const { userId, title, message, data, notificationId } = job.data;

    try {
      await this.notificationsService.sendPushNotification(userId, title, message, data);
      
      if (notificationId) {
        // Update notification to mark push as sent
        await this.notificationsService.markPushSent(notificationId);
      }

      console.log(`Push notification sent successfully to user ${userId}`);
    } catch (error) {
      console.error(`Failed to send push notification to user ${userId}:`, error);
      throw error;
    }
  }
}
