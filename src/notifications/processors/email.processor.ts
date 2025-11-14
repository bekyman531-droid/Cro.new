import { Processor, Process } from '@nestjs/bull';
import { Job } from 'bull';
import { NotificationsService } from '../notifications.service';

@Processor('email')
export class EmailProcessor {
  constructor(private notificationsService: NotificationsService) {}

  @Process('sendEmail')
  async handleSendEmail(job: Job) {
    const { to, subject, text, html, notificationId } = job.data;

    try {
      await this.notificationsService.sendEmail(to, subject, text, html);
      
      if (notificationId) {
        // Update notification to mark email as sent
        await this.notificationsService.markEmailSent(notificationId);
      }

      console.log(`Email sent successfully to ${to}`);
    } catch (error) {
      console.error(`Failed to send email to ${to}:`, error);
      throw error;
    }
  }
}
