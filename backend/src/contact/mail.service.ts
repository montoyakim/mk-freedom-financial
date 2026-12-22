import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import nodemailer, { Transporter } from 'nodemailer';
import { ContactMessage } from './contact-message.model';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly transporter: Transporter | null;

  constructor(private readonly config: ConfigService) {
    const user = config.get<string>('SMTP_USER');
    const pass = config.get<string>('SMTP_PASS');
    if (!user || !pass) {
      this.logger.warn('SMTP_USER/SMTP_PASS not set: contact messages are saved but not emailed.');
      this.transporter = null;
      return;
    }
    const port = Number(config.get('SMTP_PORT', 465));
    this.transporter = nodemailer.createTransport({
      host: config.get<string>('SMTP_HOST', 'smtp.gmail.com'),
      port,
      secure: port === 465,
      auth: { user, pass },
    });
  }

  /** Returns true when the email was handed to the SMTP server. */
  async sendContactNotification(msg: ContactMessage): Promise<boolean> {
    if (!this.transporter) return false;
    const lines = [
      `Name: ${msg.name}`,
      `Email: ${msg.email}`,
      `Phone: ${msg.phone || '-'}`,
      `Topic: ${msg.topic || '-'}`,
      '',
      msg.message,
    ];
    try {
      await this.transporter.sendMail({
        from: `"MK Freedom Financial website" <${this.config.get('MAIL_FROM')}>`,
        to: this.config.get<string>('MAIL_TO'),
        replyTo: { name: msg.name, address: msg.email },
        subject: `New inquiry from ${msg.name}${msg.topic ? ` (${msg.topic})` : ''}`,
        text: lines.join('\n'),
      });
      return true;
    } catch (err) {
      this.logger.error(`Could not send contact email #${msg.id}: ${(err as Error).message}`);
      return false;
    }
  }
}
