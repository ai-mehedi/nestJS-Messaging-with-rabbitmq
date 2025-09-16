import { Controller, Get } from '@nestjs/common';
import { EventPattern } from '@nestjs/microservices';
import { ChatMessageDto } from '@app/shared';
@Controller()
export class NotificationServiceController {
 @EventPattern('chat_message')
  async notifyReceiver(data: ChatMessageDto) {
    console.log(`New message for ${data.to}: "${data.text}" (from ${data.from})`);
  }
}
