import { Controller, Get } from '@nestjs/common';
import { ChatMessageDto } from '@app/shared';
import { EventPattern } from '@nestjs/microservices';

@Controller()
export class ChatServiceController {
private messages: ChatMessageDto[] = [];

  @EventPattern('chat_message')
  async handleChatMessage(data: ChatMessageDto) {
    this.messages.push(data);
    console.log('💾 Saved message:', data);
  }
}
