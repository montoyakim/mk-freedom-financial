import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ContactController } from './contact.controller';
import { ContactMessage } from './contact-message.model';
import { ContactService } from './contact.service';
import { MailService } from './mail.service';

@Module({
  imports: [SequelizeModule.forFeature([ContactMessage])],
  controllers: [ContactController],
  providers: [ContactService, MailService],
})
export class ContactModule {}
