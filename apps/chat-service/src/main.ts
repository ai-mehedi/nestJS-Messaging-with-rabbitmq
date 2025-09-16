import { NestFactory } from '@nestjs/core';
import { ChatServiceModule } from './chat-service.module';
import { rabbitmqConfig } from '@app/shared';
async function bootstrap() {
    const app = await NestFactory.createMicroservice(ChatServiceModule, rabbitmqConfig('chat_queue'));
  await app.listen();
  console.log('Chat Microservice running...');
}
bootstrap();
