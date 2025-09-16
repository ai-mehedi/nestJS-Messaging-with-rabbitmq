import { NestFactory } from '@nestjs/core';
import { NotificationServiceModule } from './notification-service.module';
import { rabbitmqConfig } from '@app/shared';

async function bootstrap() {
  const app = await NestFactory.createMicroservice(NotificationServiceModule, rabbitmqConfig('chat_queue'));
  await app.listen();
  console.log('Notification Microservice running...');
}
bootstrap();
