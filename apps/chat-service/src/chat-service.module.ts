import { Module } from '@nestjs/common';
import { ChatServiceController } from './chat-service.controller';

@Module({
  imports: [],
  controllers: [ChatServiceController],
  providers: [],
})
export class ChatServiceModule {}
