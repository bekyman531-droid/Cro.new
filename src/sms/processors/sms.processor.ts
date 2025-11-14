import { Processor, Process } from '@nestjs/bull';
import { Job } from 'bull';
import { NotificationsService } from '../../notifications/notifications.service';

@Processor('sms')
export class SmsProcessor {
  constructor(private notificationsService: NotificationsService) {}

  @Process('sendSms')
  async handleSendSms(job: Job) {
    const { to, message, notificationId } = job.data;

    try {
      await this.notificationsService.sendSms(to, message);
      
      if (notificationId) {
        // Update notification to mark SMS as sent
        await this.notificationsService.markSmsSent(notificationId);
      }

      console.log(`SMS sent successfully to ${to}`);
    } catch (error) {
      console.error(`Failed to send SMS to ${to}:`, error);
      throw error;
    }
  }
}
