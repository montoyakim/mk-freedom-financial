import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { ContactMessage } from './contact-message.model';
import { CreateContactDto } from './create-contact.dto';
import { MailService } from './mail.service';

@Injectable()
export class ContactService {
  constructor(
    @InjectModel(ContactMessage) private readonly messages: typeof ContactMessage,
    private readonly mail: MailService,
  ) {}

  async submit(dto: CreateContactDto): Promise<void> {
    // Bots fill the hidden honeypot field; accept silently and drop it.
    if (dto.website) return;

    const msg = await this.messages.create({
      name: dto.name,
      email: dto.email,
      phone: dto.phone || null,
      topic: dto.topic || null,
      message: dto.message,
    });

    if (await this.mail.sendContactNotification(msg)) {
      await msg.update({ emailSent: true });
    }
  }
}
