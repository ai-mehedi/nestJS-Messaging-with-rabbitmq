import { Body, Controller, Get, Post } from '@nestjs/common';
import { ClientProxy, ClientProxyFactory, Transport } from '@nestjs/microservices';
import { ChatMessageDto } from '@app/shared';

@Controller('chat')
export class ApiGatewayController {
  private client: ClientProxy;

  constructor() {
    this.client = ClientProxyFactory.create({
      transport: Transport.RMQ,
      options: {
        urls: ['amqp://guest:guest@localhost:5672'],
        queue: 'chat_queue',
        queueOptions: { durable: false },
      },
    });
  }

  @Post('send')
  async sendMessage(@Body() message: ChatMessageDto) {
    message.timestamp = new Date();
    return this.client.emit('chat_message', message); // fire-and-forget
  }
}
